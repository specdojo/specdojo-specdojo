---
specdojo:
  id: prj-0001:xer-t-full-docs-2npv-20261231t202907z-c9775684
  type: exec-result
  task_id: T-FULL-DOCS-2NPV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-2NPV/20261231T202907Z-c9775684/plan.md
  started_at: "2026-12-31T20:29:20.413Z"
  completed_at: "2026-12-31T20:37:09.973Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md` を template から新規に下書きした（status は `draft`、変更ファイルはこの 1 件）。
- 実行時の依存、開発ツールチェーン、版とライセンスの方針、環境構築、テストと CI、npm 配信、未決事項 3 件を、`package.json`・`package-lock.json`・設定ファイル・workflow・`CONTRIBUTING`・登録簿の記録に基づいて書いた。
- runner の検査（cli の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` など）のうち、実行されたものはすべて成功し、変更の種類に当たらないものは `not_applicable` だった。
- executor は対象ファイルの prettier と markdownlint、cli の `build` と `check:src-imports` を流し、いずれも成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md`: 技術スタック定義（SpecDojo CLI実装）の下書きを新規に作成した。実行時の依存、開発ツールチェーン、版とライセンスの方針、開発環境の構築、テストと CI、npm 配信、未決事項 3 件を記載した。

## 3. 申し送り

- 進め方と型の適用: 文脈（`_CONTEXT_`）の記入はなく、調査・選定は任されていないため、新しい技術や値の選定はしていない。tsd の rulebook・recipe・sample・template を使った。外部の情報は、npm が導入先のルート以外の `overrides` を読まないことと `optionalDependencies` の扱いの確認だけに使った（<https://docs.npmjs.com/cli/v11/configuring-npm/package-json>、2027-01-01 に確認）。
- 根拠の対応: Node.js の下限 22.17 は PJR-5CTM、js-yaml の互換の読み込みは PJR-RCVS、TypeScript 6 系と `@types/node` 25 系の留め置きは PJR-R8Q3・PJR-Q3F0、選定理由は PJR-7QX9、MIT は PJR-0120、audit の関門は PJR-P318、`node-pty` は PJR-481X による。
- 未決 ISSUE-01（PO）: Commander.js・js-yaml・Vitest・ESLint・markdownlint-cli・remark・Prettier・lefthook・commitlint は選定理由の記録が見つからない。`decision` に残すかを決める。
- 未決 ISSUE-02（PO / ARC）: 許容するライセンスの一覧と自動の検査がない。GPL-2.0 の `cloc` が `devDependencies` にあるが、`scripts` と `tools/` に使用箇所が見つからない。DEV が使用者を確かめ、いなければ外す案を出す。`package.json` は保護された設定のため変えていない。
- 未決 ISSUE-03（DEV / QE）: CI は Node.js 24 と 22 系の最新だけで、下限の 22.17 そのものでは確かめていない。
- 未決 3 件の期日は `_UNDECIDED_` とした。PM が登録簿へ起票するときに決める。`node-pty` の beta 版を選んだ理由は記録が見つからず、見直し条件は `_ASSUMPTION_` とした。
- 未実施の確認: `npm start -- --version` と `npm pack --dry-run` は許可がなく拒否された。`npm run check:fast` と、単独の環境での構築手順の通しは流していない。本文の確認状況の表に未実施として残した。DEV が確かめて表を更新する。
- `tsd-index` の「補足」に、CLI 実装の詳細として `tsd-specdojo-cli` への導線を足す必要がある。対象外の成果物のため変えていない。
- `ci.yml` は Markdown・frontmatter・図・履歴のリンクの検査を流さず、hook と手元の `check:fast`・`check:release` に頼っている。事実として本文に書いた。CI に足すかは未検討。
- 型の気づき 1: `specdojo:tsd-rulebook` の「本文要件」と `specdojo:tsd-template` の「採用技術と設定値」に、ライセンスと版の方針を書く場所がない。一方、カタログの tsd の `done_criteria` は「技術的制約・ライセンス・バージョン方針が識別できること」を求める。直し方の案: 本文要件の「採用技術・設定」に、ライブラリを採用する場合の条件付きの要件として版の方針とライセンスを足し、template に任意の小節を置く。
- 型の気づき 2: `specdojo:tsd-template` の「採用設定一覧」は設定値を持つ基盤（DB など）を前提とした 6 列で、多数のライブラリの一覧に使うと「設定項目」「適用範囲」がほぼ同じ値になる。本書では実行時の依存と開発ツールの 2 表に分け、列を変えた。直し方の案: ライブラリやツールチェーンの場合の列の例（技術・版の範囲・用途・設定の正本・制約・確認方法）を `specdojo:tsd-rulebook` の「採用設定の表」に足す。
- 型の気づき 3: カタログの `done_criteria` は「テストフレームワーク・CI/CD環境の参照として使えること」を求めるが、rulebook・template にテストの構成と CI の検査を書く場所がない。本書は「テストと動作確認」の章に置いた。直し方の案: 開発ツールチェーンを扱う場合の条件付きの内容として足す。
- 適用外の検証: `npx specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ 配下の成果物を変えていない）
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変えていない）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変えていない）

## 4. 進め方と型の適用

文脈（`_CONTEXT_`）の記入はなく、調査・選定は任されていないため、新しい技術や値の提案はしていない。tsd の rulebook・recipe・sample・template を使い、事実は `package.json` などの実装と設定、`CONTRIBUTING`、登録簿の記録から取った。外部の情報は、`overrides` と `optionalDependencies` の扱いの確認にだけ使った（<https://docs.npmjs.com/cli/v11/configuring-npm/package-json>、2027-01-01 に確認）。本文へ反映した元の指示はない。根拠の対応、未決事項、型の気づきは申し送りに記録されている。
