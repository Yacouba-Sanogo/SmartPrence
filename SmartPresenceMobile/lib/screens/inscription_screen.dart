import 'package:flutter/material.dart';

import '../core/api/erreurs.dart';
import '../core/auth/auth_service.dart';
import '../core/design/couleurs.dart';
import '../core/design/typographie.dart';
import '../widgets/communs.dart';

/// Inscription libre d'un étudiant.
///
/// Le verrou n'est pas le compte (le candidat n'en a pas) mais le numéro CENOU, qui
/// doit figurer au référentiel de la scolarité et n'avoir jamais servi. Une fois
/// l'inscription acceptée, l'étudiant est connecté d'emblée.
class InscriptionScreen extends StatefulWidget {
  const InscriptionScreen({super.key, required this.auth});

  final AuthService auth;

  @override
  State<InscriptionScreen> createState() => _InscriptionScreenState();
}

/// Classe ouverte à l'inscription, avec ce qui sert au choix en cascade.
class _ClasseOuverte {
  const _ClasseOuverte({
    required this.id,
    required this.libelle,
    required this.filiere,
    required this.niveau,
    this.option,
  });

  final int id;
  final String libelle;
  final String filiere;
  final String niveau;
  final String? option;

  /// Libellé d'un niveau absent ou « Non spécifié » côté serveur.
  static const niveauInconnu = 'Niveau non précisé';

  factory _ClasseOuverte.depuisJson(Map<String, dynamic> c) {
    final promotion = c['promotion'] as Map<String, dynamic>?;
    final niveauBrut = (promotion?['niveau'] as String?)?.trim();
    final niveau = (niveauBrut == null ||
            niveauBrut.isEmpty ||
            niveauBrut == 'Non spécifié')
        ? niveauInconnu
        : niveauBrut;
    final option = (c['optionLibelle'] as String?)?.trim();
    return _ClasseOuverte(
      id: (c['id'] as num).toInt(),
      libelle: '${c['libelle'] ?? c['code']}',
      filiere: (c['filiereLibelle'] as String?)?.trim().isNotEmpty == true
          ? (c['filiereLibelle'] as String).trim()
          : 'Autres formations',
      niveau: niveau,
      option: (option == null || option.isEmpty) ? null : option,
    );
  }
}

/// Ordre naturel des niveaux : Licence avant Master, puis par année.
int _rangNiveau(String niveau) {
  final n = niveau.toLowerCase();
  final annee = int.tryParse(RegExp(r'\d+').firstMatch(n)?.group(0) ?? '') ?? 9;
  if (n.startsWith('licence')) return annee;
  if (n.startsWith('master')) return 10 + annee;
  if (n.startsWith('doctorat')) return 20 + annee;
  return 50;
}

class _InscriptionScreenState extends State<InscriptionScreen> {
  /// Domaine que le serveur ajoute au numéro CENOU quand l'étudiant n'a pas
  /// d'email (`app.security.domaine-etudiants`). Il sert uniquement à ouvrir la
  /// session juste après l'inscription ; à défaut, l'étudiant revient à la connexion.
  static const _domaineParDefaut = 'etudiant.smartpresence.local';

  final _formulaire = GlobalKey<FormState>();
  final _cenou = TextEditingController();
  final _nom = TextEditingController();
  final _prenom = TextEditingController();
  final _email = TextEditingController();
  final _motDePasse = TextEditingController();

  List<_ClasseOuverte> _classes = const [];
  String? _filiere;
  String? _niveau;
  String? _option;
  int? _classeId;

  /// Réglé par l'administration : le champ CENOU n'apparaît que s'il est demandé.
  bool _cenouActif = true;
  bool _configurationChargee = false;
  bool _motDePasseVisible = false;
  bool _enCours = false;
  String? _erreur;

  @override
  void initState() {
    super.initState();
    _chargerConfiguration();
    _chargerClasses();
  }

  Future<void> _chargerConfiguration() async {
    try {
      final donnees = await widget.auth.client.get('/inscription/configuration');
      if (mounted && donnees is Map) {
        setState(() => _cenouActif = donnees['numeroCenouActif'] != false);
      }
    } on ErreurApi {
      // Serveur antérieur au réglage : le numéro CENOU reste demandé.
    } finally {
      if (mounted) setState(() => _configurationChargee = true);
    }
  }

  // ---- Choix en cascade : filière → niveau → option → classe ----

  List<String> get _filieres {
    final liste = _classes.map((c) => c.filiere).toSet().toList()
      ..sort((a, b) {
        // Les classes hors référentiel passent après les filières de l'ENETP.
        if (a == 'Autres formations') return 1;
        if (b == 'Autres formations') return -1;
        return a.compareTo(b);
      });
    return liste;
  }

  List<String> get _niveaux {
    final liste = _classes
        .where((c) => c.filiere == _filiere)
        .map((c) => c.niveau)
        .toSet()
        .toList()
      ..sort((a, b) => _rangNiveau(a).compareTo(_rangNiveau(b)));
    return liste;
  }

  List<_ClasseOuverte> get _classesDuNiveau => _classes
      .where((c) => c.filiere == _filiere && c.niveau == _niveau)
      .toList();

  List<String> get _options => _classesDuNiveau
      .map((c) => c.option)
      .whereType<String>()
      .toSet()
      .toList()
    ..sort();

  List<_ClasseOuverte> get _classesRetenues => _classesDuNiveau
      .where((c) => _options.isEmpty || c.option == _option)
      .toList();

  /// Une seule classe possible : elle est retenue sans rien demander de plus.
  void _deduireClasse() {
    final retenues = _classesRetenues;
    _classeId = retenues.length == 1 ? retenues.first.id : null;
  }

  @override
  void dispose() {
    _cenou.dispose();
    _nom.dispose();
    _prenom.dispose();
    _email.dispose();
    _motDePasse.dispose();
    super.dispose();
  }

  Future<void> _chargerClasses() async {
    try {
      final donnees = await widget.auth.client.get('/inscription/classes');
      final liste = (donnees as List)
          .map((c) => _ClasseOuverte.depuisJson(c as Map<String, dynamic>))
          .toList();
      if (mounted) setState(() => _classes = liste);
    } on ErreurApi {
      // Le choix de classe est facultatif (le référentiel peut l'imposer) :
      // son absence ne doit pas bloquer l'inscription.
    }
  }

  Future<void> _inscrire() async {
    if (!(_formulaire.currentState?.validate() ?? false)) return;
    if (_classes.isNotEmpty && _classeId == null) {
      setState(() => _erreur =
          'Choisissez votre filière, votre niveau${_options.isNotEmpty ? ', votre option' : ''} et votre classe.');
      return;
    }
    setState(() {
      _erreur = null;
      _enCours = true;
    });

    final numero = _cenou.text.trim();
    final email = _email.text.trim();
    try {
      await widget.auth.client.post('/inscription', corps: {
        if (_cenouActif) 'numeroCenou': numero,
        'nom': _nom.text.trim(),
        'prenom': _prenom.text.trim(),
        if (email.isNotEmpty) 'email': email,
        if (_classeId != null) 'classeId': _classeId,
        'motDePasse': _motDePasse.text,
      });
    } on ErreurApi catch (e) {
      if (mounted) setState(() => _erreur = e.message);
      if (mounted) setState(() => _enCours = false);
      return;
    }

    // Sans CENOU, l'email est obligatoire : c'est lui l'identifiant.
    final identifiant = email.isNotEmpty
        ? email.toLowerCase()
        : '${numero.toLowerCase()}@$_domaineParDefaut';
    try {
      await widget.auth.connecter(identifiant, _motDePasse.text);
      // La navigation est pilotée par l'état d'authentification.
      if (mounted) Navigator.of(context).popUntil((r) => r.isFirst);
    } on ErreurApi {
      if (!mounted) return;
      Navigator.of(context).pop();
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
          content: Text('Inscription enregistrée. Vous pouvez vous connecter.')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(gradient: Couleurs.degradeEntete),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(Espaces.xxl),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Align(
                  alignment: Alignment.centerLeft,
                  child: IconButton(
                    onPressed: _enCours ? null : () => Navigator.of(context).pop(),
                    icon: const Icon(Icons.arrow_back_rounded, color: Colors.white),
                    tooltip: 'Retour',
                  ),
                ),
                const SizedBox(height: Espaces.md),
                Text('Créer mon compte',
                    style: Typo.titreEcran
                        .copyWith(color: Colors.white, fontSize: 26)),
                const SizedBox(height: Espaces.sm),
                Text(
                  _cenouActif
                      ? 'Votre numéro CENOU doit figurer au référentiel de la scolarité.'
                      : 'Choisissez votre filière et votre niveau, puis créez votre accès.',
                  style: Typo.corpsAttenue
                      .copyWith(color: Colors.white.withValues(alpha: 0.78)),
                ),
                const SizedBox(height: Espaces.xl),
                Carte(
                  ombre: Couleurs.ombreFlottante,
                  padding: const EdgeInsets.all(Espaces.xl),
                  enfant: Form(
                    key: _formulaire,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        if (_erreur != null) ...[
                          Bandeau.erreur(
                            message: _erreur!,
                            surFermeture: () => setState(() => _erreur = null),
                          ),
                          const SizedBox(height: Espaces.lg),
                        ],
                        if (!_configurationChargee)
                          const Padding(
                            padding: EdgeInsets.only(bottom: Espaces.lg),
                            child: LinearProgressIndicator(minHeight: 2),
                          ),
                        if (_cenouActif)
                          _champ('Numéro CENOU', _cenou,
                              validateur: (v) =>
                                  _requis(v, 'Saisissez votre numéro CENOU')),
                        _champ('Nom', _nom,
                            validateur: (v) => _requis(v, 'Saisissez votre nom'),
                            capitalisation: TextCapitalization.words),
                        _champ('Prénom', _prenom,
                            validateur: (v) => _requis(v, 'Saisissez votre prénom'),
                            capitalisation: TextCapitalization.words),
                        _champ(_cenouActif ? 'Email (facultatif)' : 'Email', _email,
                            clavier: TextInputType.emailAddress,
                            validateur: (v) {
                              final valeur = v?.trim() ?? '';
                              if (valeur.isEmpty) {
                                return _cenouActif
                                    ? null
                                    : 'Votre email sert à vous connecter';
                              }
                              return valeur.contains('@')
                                  ? null
                                  : "Format d'email invalide";
                            }),
                        if (_classes.isNotEmpty) ..._choixDeClasse(),
                        Text('Mot de passe', style: Typo.suretitre),
                        const SizedBox(height: 6),
                        TextFormField(
                          controller: _motDePasse,
                          obscureText: !_motDePasseVisible,
                          enabled: !_enCours,
                          onFieldSubmitted: (_) => _enCours ? null : _inscrire(),
                          decoration: InputDecoration(
                            hintText: '8 caractères minimum',
                            suffixIcon: IconButton(
                              onPressed: () => setState(
                                  () => _motDePasseVisible = !_motDePasseVisible),
                              icon: Icon(
                                _motDePasseVisible
                                    ? Icons.visibility_off_outlined
                                    : Icons.visibility_outlined,
                                size: 20,
                                color: Couleurs.encreDiscrete,
                              ),
                            ),
                          ),
                          validator: (v) => (v == null || v.length < 8)
                              ? 'Au moins 8 caractères'
                              : null,
                        ),
                        const SizedBox(height: Espaces.xl),
                        FilledButton(
                          onPressed: _enCours ? null : _inscrire,
                          child: _enCours
                              ? const SizedBox(
                                  width: 20,
                                  height: 20,
                                  child: CircularProgressIndicator(
                                      strokeWidth: 2.2, color: Colors.white),
                                )
                              : const Text("S'inscrire"),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  /// Filière, niveau, option (s'il y en a), puis la classe quand il en reste plusieurs.
  List<Widget> _choixDeClasse() {
    final retenues = _filiere != null && _niveau != null && (_options.isEmpty || _option != null)
        ? _classesRetenues
        : const <_ClasseOuverte>[];
    return [
      _liste<String>(
        libelle: 'Filière',
        indication: 'Choisissez votre filière',
        valeur: _filiere,
        elements: [for (final f in _filieres) (f, f)],
        surChoix: (v) => setState(() {
          _filiere = v;
          _niveau = null;
          _option = null;
          _classeId = null;
        }),
      ),
      if (_filiere != null)
        _liste<String>(
          libelle: 'Niveau',
          indication: 'Choisissez votre niveau',
          valeur: _niveau,
          elements: [for (final n in _niveaux) (n, n)],
          surChoix: (v) => setState(() {
            _niveau = v;
            _option = null;
            _deduireClasse();
          }),
        ),
      if (_filiere != null && _niveau != null && _options.isNotEmpty)
        _liste<String>(
          libelle: 'Option',
          indication: 'Choisissez votre option',
          valeur: _option,
          elements: [for (final o in _options) (o, o)],
          surChoix: (v) => setState(() {
            _option = v;
            _deduireClasse();
          }),
        ),
      if (retenues.length > 1)
        _liste<int>(
          libelle: 'Classe',
          indication: 'Choisissez votre classe',
          valeur: _classeId,
          elements: [for (final c in retenues) (c.id, c.libelle)],
          surChoix: (v) => setState(() => _classeId = v),
        )
      else if (retenues.length == 1)
        Padding(
          padding: const EdgeInsets.only(bottom: Espaces.lg),
          child: Row(
            children: [
              const Icon(Icons.check_circle_rounded,
                  size: 18, color: Couleurs.succes),
              const SizedBox(width: 8),
              Expanded(
                child: Text('Classe : ${retenues.first.libelle}',
                    style: Typo.corps),
              ),
            ],
          ),
        ),
    ];
  }

  Widget _liste<T>({
    required String libelle,
    required String indication,
    required T? valeur,
    required List<(T, String)> elements,
    required ValueChanged<T?> surChoix,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: Espaces.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(libelle, style: Typo.suretitre),
          const SizedBox(height: 6),
          DropdownButtonFormField<T>(
            // La clé force la reconstruction quand un choix parent remet la valeur à zéro.
            key: ValueKey('$libelle-$valeur-${elements.length}'),
            initialValue: valeur,
            isExpanded: true,
            decoration: InputDecoration(hintText: indication),
            items: [
              for (final (v, texte) in elements)
                DropdownMenuItem(
                    value: v,
                    child: Text(texte, overflow: TextOverflow.ellipsis)),
            ],
            onChanged: _enCours ? null : surChoix,
          ),
        ],
      ),
    );
  }

  String? _requis(String? v, String message) =>
      (v == null || v.trim().isEmpty) ? message : null;

  Widget _champ(
    String libelle,
    TextEditingController controleur, {
    required String? Function(String?) validateur,
    TextInputType? clavier,
    TextCapitalization capitalisation = TextCapitalization.none,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: Espaces.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(libelle, style: Typo.suretitre),
          const SizedBox(height: 6),
          TextFormField(
            controller: controleur,
            enabled: !_enCours,
            keyboardType: clavier,
            textInputAction: TextInputAction.next,
            textCapitalization: capitalisation,
            autocorrect: false,
            validator: validateur,
          ),
        ],
      ),
    );
  }
}
