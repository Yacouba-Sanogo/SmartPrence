import '../models/note.dart';

/// Règles de notation partagées par la saisie des notes et la planification des
/// évaluations : l'appréciation déduite de la note, et l'intitulé déduit de la nature.
///
/// Les deux ne font que proposer : l'enseignant garde la main, et dès qu'il retouche
/// le champ, sa saisie n'est plus écrasée.
abstract final class Notation {
  /// Mention usuelle d'une note sur 20, selon le barème des bulletins.
  static String appreciation(double note) {
    if (note >= 18) return 'Excellent';
    if (note >= 16) return 'Très bien';
    if (note >= 14) return 'Bien';
    if (note >= 12) return 'Assez bien';
    if (note >= 10) return 'Passable';
    if (note >= 5) return 'Insuffisant';
    return 'Très insuffisant';
  }

  /// Nom court d'une nature d'épreuve, tel qu'on l'écrit dans un intitulé.
  static String base(TypeEvaluation type) => switch (type) {
        TypeEvaluation.devoir => 'Devoir',
        TypeEvaluation.interrogation => 'Interrogation',
        TypeEvaluation.travauxPratiques => 'TP',
        TypeEvaluation.composition => 'Composition',
        TypeEvaluation.examen => 'Examen',
      };

  /// Intitulé suivant pour [type] — « Devoir 3 » après deux devoirs.
  ///
  /// [intitulesMemeNature] sont les intitulés déjà donnés à des épreuves de la même
  /// nature (même matière). Le rang retenu est le plus grand entre leur nombre et le
  /// plus haut numéro lu dedans : un « Devoir 4 » saisi à la main après un seul devoir
  /// fait proposer « Devoir 5 », pas un second « Devoir 2 ».
  static String intituleSuivant(TypeEvaluation type, Iterable<String> intitulesMemeNature) {
    final nom = base(type);
    final motif = RegExp(
      '^\\s*${RegExp.escape(nom)}\\s*(?:n\\s*[°o]\\s*)?(\\d+)',
      caseSensitive: false,
    );
    var rang = 0;
    var nombre = 0;
    for (final intitule in intitulesMemeNature) {
      nombre++;
      final trouve = motif.firstMatch(intitule);
      final numero = trouve == null ? null : int.tryParse(trouve.group(1)!);
      if (numero != null && numero > rang) rang = numero;
    }
    return '$nom ${(rang > nombre ? rang : nombre) + 1}';
  }
}
