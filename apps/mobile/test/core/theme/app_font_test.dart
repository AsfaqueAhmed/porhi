import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porhi/core/theme/porhi_theme.dart';

void main() {
  testWidgets('every kind of themed text uses the bundled Bangla font', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: PorhiTheme.current,
        home: Scaffold(
          appBar: AppBar(title: const Text('শিরোনাম')),
          body: Column(
            children: <Widget>[
              const Text('লেখা', style: TextStyle(fontSize: 12)),
              FilledButton(onPressed: () {}, child: const Text('বোতাম ১')),
              ElevatedButton(onPressed: () {}, child: const Text('বোতাম ২')),
              OutlinedButton(onPressed: () {}, child: const Text('বোতাম ৩')),
              TextButton(onPressed: () {}, child: const Text('বোতাম ৪')),
              ChoiceChip(
                label: const Text('বাছাই'),
                selected: true,
                onSelected: (_) {},
              ),
              const TextField(
                decoration: InputDecoration(hintText: 'খুঁজুন'),
              ),
            ],
          ),
          bottomNavigationBar: NavigationBar(
            destinations: const <Widget>[
              NavigationDestination(icon: SizedBox(), label: 'হোম'),
              NavigationDestination(icon: SizedBox(), label: 'বিষয়'),
            ],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();

    final texts = tester.widgetList<RichText>(find.byType(RichText));
    final wrong = <String>[
      for (final text in texts)
        if (RegExp('[\u0980-\u09FF]').hasMatch(text.text.toPlainText()) &&
            text.text.style?.fontFamily != PorhiTheme.fontFamily)
          '${text.text.toPlainText()}: ${text.text.style?.fontFamily}',
    ];
    expect(wrong, isEmpty);
    expect(texts.length, greaterThan(8));
  });
}
