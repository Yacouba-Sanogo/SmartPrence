import 'package:flutter_test/flutter_test.dart';
import 'package:smartpresence_mobile/core/notation.dart';
import 'package:smartpresence_mobile/models/annonce.dart';
import 'package:smartpresence_mobile/models/note.dart';

void main() {
  group('Appréciation selon la note', () {
    test('suit le barème des bulletins, bornes comprises', () {
      expect(Notation.appreciation(4.99), 'Très insuffisant');
      expect(Notation.appreciation(9.99), 'Insuffisant');
      expect(Notation.appreciation(10), 'Passable');
      expect(Notation.appreciation(11.99), 'Passable');
      expect(Notation.appreciation(12), 'Assez bien');
      expect(Notation.appreciation(13.99), 'Assez bien');
      expect(Notation.appreciation(14), 'Bien');
      expect(Notation.appreciation(15.99), 'Bien');
      expect(Notation.appreciation(16), 'Très bien');
      expect(Notation.appreciation(18), 'Excellent');
      expect(Notation.appreciation(20), 'Excellent');
    });
  });

  group('Intitulé selon la nature', () {
    test('commence à 1 pour une nature encore jamais notée', () {
      expect(Notation.intituleSuivant(TypeEvaluation.devoir, const []), 'Devoir 1');
      expect(Notation.intituleSuivant(TypeEvaluation.travauxPratiques, const []), 'TP 1');
      expect(Notation.intituleSuivant(TypeEvaluation.interrogation, const []), 'Interrogation 1');
    });

    test('compte les épreuves déjà données', () {
      expect(Notation.intituleSuivant(TypeEvaluation.devoir, const ['Devoir 1']), 'Devoir 2');
      expect(Notation.intituleSuivant(TypeEvaluation.devoir, const ['Devoir n°1', 'Devoir 2']), 'Devoir 3');
    });

    test('suit le plus haut numéro écrit à la main', () {
      expect(Notation.intituleSuivant(TypeEvaluation.devoir, const ['devoir 4']), 'Devoir 5');
    });

    test('un intitulé libre compte sans fausser le rang', () {
      expect(Notation.intituleSuivant(TypeEvaluation.travauxPratiques, const ['Montage RLC']), 'TP 2');
    });
  });

  group('Destination d’une notification', () {
    Annonce lire(Map<String, dynamic> json) => Annonce.depuisJson({'id': '1', 'message': '', ...json});

    test('prend la cible envoyée par le serveur', () {
      expect(lire({'titre': 'Peu importe', 'cible': 'SUPPORTS'}).cible, CibleNotification.supports);
      expect(lire({'titre': 'Peu importe', 'cible': 'BIBLIOTHEQUE'}).cible, CibleNotification.bibliotheque);
    });

    test('déduit la cible du titre pour les anciennes notifications', () {
      expect(lire({'titre': 'Nouveau support — Comptabilité'}).cible, CibleNotification.supports);
      expect(lire({'titre': 'Réclamation acceptée'}).cible, CibleNotification.notes);
      expect(lire({'titre': 'Livre à rendre demain'}).cible, CibleNotification.bibliotheque);
    });

    test('une annonce simple n’a pas de destination', () {
      expect(lire({'titre': 'Bienvenue à l’ENETP', 'type': 'ANNONCE'}).cible, isNull);
    });
  });
}
