import 'package:flutter_test/flutter_test.dart';

import 'package:app_recomendacao/main.dart';

void main() {
  testWidgets('A tela inicial convida a buscar locais', (tester) async {
    await tester.pumpWidget(const MeuAppEngenharia());

    expect(find.text('Buscar Locais Reais'), findsOneWidget);
    expect(find.text('Clique no botão para buscar.'), findsOneWidget);
  });
}
