export const languages={en:'English',de:'Deutsch',fr:'Français',ar:'العربية',es:'Español','pt-BR':'Português','zh-CN':'简体中文',ja:'日本語',ko:'한국어',hi:'हिन्दी',tr:'Türkçe'};
const keys='overview analysis records guide local privacy language theme import sample clear empty export search all source fixture input error'.split(' ');
const rows={
en:'Overview|Analysis|Records|Runbook|Local processing|Your input stays in this browser session.|Language|Theme|Import file|Load sample|Clear|No records|Export report|Search|All|Source|Fictional sample|Imported data|Invalid input',
de:'Übersicht|Analyse|Datensätze|Betriebshandbuch|Lokale Verarbeitung|Ihre Eingaben bleiben in dieser Browsersitzung.|Sprache|Design|Datei importieren|Beispiel laden|Leeren|Keine Datensätze|Bericht exportieren|Suchen|Alle|Quelle|Fiktives Beispiel|Importierte Daten|Ungültige Eingabe',
fr:'Vue générale|Analyse|Données|Guide|Traitement local|Vos données restent dans cette session du navigateur.|Langue|Thème|Importer|Charger un exemple|Effacer|Aucune donnée|Exporter le rapport|Rechercher|Tous|Source|Exemple fictif|Données importées|Entrée invalide',
ar:'نظرة عامة|تحليل|السجلات|دليل التشغيل|معالجة محلية|تبقى بياناتك في جلسة المتصفح هذه.|اللغة|المظهر|استيراد ملف|تحميل مثال|مسح|لا توجد سجلات|تصدير التقرير|بحث|الكل|المصدر|مثال افتراضي|بيانات مستوردة|إدخال غير صالح',
es:'Resumen|Análisis|Registros|Manual|Procesamiento local|Los datos permanecen en esta sesión del navegador.|Idioma|Tema|Importar archivo|Cargar ejemplo|Borrar|Sin registros|Exportar informe|Buscar|Todos|Fuente|Ejemplo ficticio|Datos importados|Entrada no válida',
'pt-BR':'Visão geral|Análise|Registros|Manual|Processamento local|Seus dados ficam nesta sessão do navegador.|Idioma|Tema|Importar arquivo|Carregar exemplo|Limpar|Sem registros|Exportar relatório|Buscar|Todos|Fonte|Exemplo fictício|Dados importados|Entrada inválida',
'zh-CN':'概览|分析|记录|操作指南|本地处理|输入仅保留在此浏览器会话中。|语言|主题|导入文件|加载示例|清除|无记录|导出报告|搜索|全部|来源|虚构示例|导入数据|输入无效',
ja:'概要|分析|記録|運用ガイド|ローカル処理|入力はこのブラウザーセッション内に留まります。|言語|テーマ|ファイルを取り込む|サンプルを読み込む|消去|記録なし|レポートを出力|検索|すべて|出典|架空のサンプル|取り込んだデータ|無効な入力',
ko:'개요|분석|기록|운영 가이드|로컬 처리|입력은 이 브라우저 세션에만 남습니다.|언어|테마|파일 가져오기|예제 불러오기|지우기|기록 없음|보고서 내보내기|검색|전체|출처|가상 예제|가져온 데이터|잘못된 입력',
hi:'अवलोकन|विश्लेषण|रिकॉर्ड|संचालन गाइड|स्थानीय प्रसंस्करण|आपका इनपुट इसी ब्राउज़र सत्र में रहता है।|भाषा|थीम|फ़ाइल आयात|नमूना लोड करें|साफ़ करें|कोई रिकॉर्ड नहीं|रिपोर्ट निर्यात|खोजें|सभी|स्रोत|काल्पनिक नमूना|आयातित डेटा|अमान्य इनपुट',
tr:'Genel bakış|Analiz|Kayıtlar|Kılavuz|Yerel işleme|Verileriniz bu tarayıcı oturumunda kalır.|Dil|Tema|Dosya içe aktar|Örnek yükle|Temizle|Kayıt yok|Raporu dışa aktar|Ara|Tümü|Kaynak|Kurgusal örnek|İçe aktarılan veri|Geçersiz girdi'};
export const words=Object.fromEntries(Object.entries(rows).map(([lang,s])=>[lang,Object.fromEntries(keys.map((k,i)=>[k,s.split('|')[i]]))]));
