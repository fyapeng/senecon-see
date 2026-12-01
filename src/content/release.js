const version = "v3.0.2";
const codeVersion = "v3.0.1";
const releases = "https://github.com/fyapeng/senecon-see/releases";
const download = `${releases}/download/${version}/`;

export const release = {
  version,
  codeVersion,
  date: "2026年12月1日",
  url: `${releases}/tag/${version}`,
  textbook: `${download}StructuralEstimation_Textbook.pdf`,
  code: `${download}StructuralEstimation_Code_${codeVersion}.zip`,
  chapter: (n) => `${download}StructuralEstimation_ch${String(n).padStart(2, "0")}.pdf`,
  appendix: (letter) => `${download}StructuralEstimation_appendix${letter}.pdf`,
};
