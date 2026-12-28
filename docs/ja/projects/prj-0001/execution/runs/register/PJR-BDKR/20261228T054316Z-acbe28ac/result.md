---
specdojo:
  id: prj-0001:xer-pjr-bdkr-20261228t054316z-acbe28ac
  type: exec-result
  task_id: PJR-BDKR
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BDKR/20261228T054316Z-acbe28ac/plan.md
  started_at: "2026-12-28T05:43:52.509Z"
  completed_at: "2026-12-28T06:13:39.182Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: markdownlint-cli2（変えた rulebook）"
---

# Edit Result

## 1. 実施内容

- PJR-57RT・PJR-V3F0・PJR-SQNJ・PJR-604Y の直しと、indie の決定 R1〜R5 を、cli の型の日本語版と英語版へ反映した。
- 型の宣言は、必要だがまだ無いものは項目を省き、要らないものは `not-needed` と書く形にそろえた。図の記法の型は、読む実装に困る影響が無いことを確かめたうえで、`recipe`・`sample`・`template` の 3 欄をすべて `not-needed` にした。
- 宣言と合わなくなった本文の文と成果物リファレンスの表を直し、図の線の書き方と凡例、進捗報告と議事録の ID の連番、機能一覧に当てる作成ルール、システム受入条件の題名と完了条件、契約一覧の例の書き方などにあった決まりと例の食い違いも直した。
- `opr-index` の template は、`opr-template` が分冊向けの文面のため宣言しなかった。実装・`status`・`CHANGELOG.md` は変えていない。
- 個票の対応結果には、宣言の変更一覧、`not-needed` のまま残した型、読む実装への影響、CHANGELOG に書く事項を記載した。
- executor の確認では、翻訳 469 件がすべて最新（stale 0）で、成果物リファレンスの型の列も最新だった。`catalog validate` と `exec validate` は警告ありで通過した。
- 親の検証では、`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`test:docs`・`validate:schema` の実行分がすべて passed だった。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 日本語版と同じく、成果物リファレンスの表を型の宣言に合わせて直した。
- `cli:docs/en/specdojo/samples/cdfd-uc-sample.md`: 日本語版の見本と同じ内容を英語版へ反映した。
- `cli:docs/en/specdojo/templates/dct-system-acceptance-criteria-template.yaml`: 日本語版の同テンプレートと同じ内容を英語版へ反映した。
- `cli:docs/en/translated-from.yaml`: 英語版の反映に合わせて、翻訳元の版を更新した。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 成果物リファレンスの表を、そろえた型の宣言に合わせて直した。
- `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md`: 図の線の書き方と凡例について、決まりと例の食い違いを直した。
- `cli:docs/ja/specdojo/templates/dct-system-acceptance-criteria-template.yaml`: システム受入条件の題名・完了条件に関する決まりとの食い違いを直す対象として更新した。
- `cli:docs/en/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/rulebooks/`: 50 件（変更 50 件）
- `cli:docs/en/specdojo/samples/`: ほか 2 件（変更 2 件）
- `cli:docs/en/specdojo/templates/`: ほか 3 件（変更 3 件）
- `cli:docs/ja/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/rulebooks/`: 50 件（変更 50 件）
- `cli:docs/ja/specdojo/samples/`: ほか 2 件（変更 2 件）
- `cli:docs/ja/specdojo/templates/`: ほか 3 件（変更 3 件）
- `cli:docs/specdojo/schemas/v1/`: 1 件（変更 1 件）

## 3. 申し送り

- indie が選ぶこと: opr-index の template。入口用を新しく作る、opr-template を入口と分冊の両方に使える形に直す、not-needed のままにする、の 3 案がある。
- indie が選ぶこと: 影響調査の 4 種の template。imp-operations だけ本文に理由があるため not-needed のまま、ほかの 3 種は「要るが、まだ無い」になった。4 種をそろえるなら、どちらかに寄せる。
- 後続の作業: 項目を省いた型の recipe・template と、sysd の sample を、型の確定の後に作る。sysd は sample を作るまで、型の見直しのレビューで sample が足りないと扱われる。
- CHANGELOG に書く事項（Changed と Fixed の文案、利用者への影響）は、個票の対応結果の小節にある。
- 後片付け: project の tmp/bdkr/list.mjs（使わなかった確認用のスクリプト）は、削除が許可されず残っている。commit の対象ではない。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

個票の入力にあるレビュー由来の直しと indie の決定 R1〜R5 を基準に、cli の型の宣言と本文を日本語版・英語版の両方で直した。図の記法の型の欄をそろえる前に、その欄を読む実装への影響を確かめた。運用手順の入口の文書に個別の手順書のひな形を使う案は、文と章の名前が入口の文書の章と合わないため採らなかった。
