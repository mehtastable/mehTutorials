// Small highlight.js grammars for languages it doesn't have (SPSS) or only has in a very large file (Wolfram Language).
// The same file is used in meh.Reference and meh.Tutorials.
(function () {
  if (!window.hljs) return;
  hljs.registerLanguage("spss", () => ({
    name: "SPSS syntax", case_insensitive: true,
    keywords: {
      keyword: "data list free begin end variable labels value variables level missing values compute recode if do else loop repeat execute select temporary sort cases by split file filter off aggregate outfile infile match files add get save rename keep drop into thru lowest highest sysmis copy rank weight title subtitle format formats width autorecode varstocases casestovars make index import export type string numeric set show define enddefine leave print list display dictionary with to and or not eq ne gt lt ge le all use descending first count",
      built_in: "frequencies descriptives examine crosstabs means t-test oneway npar tests correlations regression glm unianova logistic reliability factor quick cluster graph nonpar corr univariate roc",
      literal: "mean stddev min max sum median mode variance default",
    },
    contains: [
      { className: "comment", begin: /^\s*(\*|COMMENT\b)/, end: /\.\s*$/ }, { className: "comment", begin: /\/\*/, end: /\*\/|$/ },
      { className: "string", begin: /'/, end: /'/ }, { className: "string", begin: /"/, end: /"/ },
      { className: "attr", begin: /\/[A-Za-z][\w-]*/ }, { className: "number", begin: /\b\d+(\.\d+)?\b/ },
    ],
  }));
  hljs.registerLanguage("wolfram", h => ({
    name: "Wolfram Language",
    keywords: { $pattern: /[A-Za-z$][\w$]*/, keyword: "If Which Switch Do For While Module Block With Return Break Continue Function Table Map Select Fold Nest", literal: "True False Null None All Automatic Infinity Pi E I" },
    contains: [
      h.COMMENT(/\(\*/, /\*\)/, { contains: ["self"] }), { className: "string", begin: /"/, end: /"/, contains: [{ begin: /\\./ }] },
      { className: "params", begin: /\b[a-zA-Z]\w*_{1,3}(\w+)?/ }, { className: "number", begin: /\b\d+(\.\d*)?/ },
      { className: "title function_", begin: /\b[A-Z][A-Za-z0-9]*(?=\[|\s*(?:\/@|@))/ },
    ],
  }));
})();
