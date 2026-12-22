// QR-Codes der Website (src/static/assets/img/qr/<utm>.svg) erzeugen.
// Aufruf in einem leeren Dart-Projekt mit der Abhängigkeit qr 3.0.2:
//   dart run bin/qr-website.dart <Zielordner> <Liste.txt>
// Liste.txt: je Produkt zwei Zeilen, zuerst das Kürzel (Feld utm), dann die Adresse aus qrUrl(app) in src/lib/site.mjs.
// Der Build vergleicht die Adresse in der Datei mit qrUrl und bricht bei Abweichungen ab.
import 'dart:io';
import 'package:qr/qr.dart';
void main(List<String> a) {
  final out = a[0]; a = File(a[1]).readAsLinesSync();
  for (var i = 0; i + 1 < a.length; i += 2) {
    final img = QrImage(QrCode.fromData(data: a[i + 1], errorCorrectLevel: QrErrorCorrectLevel.L));
    final n = img.moduleCount, d = StringBuffer();
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n;) {
        if (!img.isDark(y, x)) { x++; continue; }
        var e = x; while (e < n && img.isDark(y, e)) { e++; }
        d.write('M$x ${y}h${e - x}v1h-${e - x}z'); x = e;
      }
    }
    final url = a[i + 1].replaceAll('&', '&amp;');
    File('$out/${a[i]}.svg').writeAsStringSync('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><desc>$url</desc><path fill="#fff" d="M-4-4h${n + 8}v${n + 8}h-${n + 8}z"/><path fill="#0a1020" d="$d"/></svg>\n');
    print('${a[i]} $n Module, ${a[i + 1].length} Zeichen');
  }
}
