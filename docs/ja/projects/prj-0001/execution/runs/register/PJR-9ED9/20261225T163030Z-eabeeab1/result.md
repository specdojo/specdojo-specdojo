---
specdojo:
  id: prj-0001:xer-pjr-9ed9-20261225t163030z-eabeeab1
  type: exec-result
  task_id: PJR-9ED9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9ED9/20261225T163030Z-eabeeab1/plan.md
  started_at: "2026-12-25T16:31:16.237Z"
  completed_at: "2026-12-25T19:02:20.152Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 個票 PJR-9ED9 の作業内容の表と対応結果を更新した。変更したのは docs/ja/projects/prj-0001/controls/project-register/pjr-9ed9-audit-english-docs-and-output.md だけで、コード・文書・設定・CHANGELOG.md・ほかの個票は変えていない。正本と意味が逆になる訳や、必須・禁止の強さの違いは見つからなかった。確かめた所見 13 件（E1・E2・D1〜D8・J1〜J3）と推測の所見 4 件（S1〜S4）を分けて記載した。未確認の範囲: コマンドを流した再現、文書サイトの表示、grade・catalog・docs・devcontainer・test-docs の文の表の全件照合、型と標準の英訳の本文、機械の検査で拾えない意味の違い。作業用の一時ファイルは削除に承認が要るため tmp/audit/ に残した（git 管理外）。

## 2. 変更ファイル

- なし

## 3. 申し送り

- E1（中・コードで確認、再現は未実施）: `src/test-docs/requirements.ts` は要約に使う列を日本語の語だけで見分ける。英語の受入条件の表では `Condition` でなく `Type` の値が要約になる。案: 英語の語を加える。
- E2（中・コードで確認、再現は未実施）: `pm-review-viewpoints.yaml` の `operations_headings` が日本語だけで、英語の文書では `operations_ratio` が常に 0 になり指摘が出ない。案: 英語の語を加え、`src/grade/size-metrics.ts` の `DOCUMENT_OPERATIONS_RE` と `REQUIREMENTS_TABLE` も英語に対応させる。
- J2（中・雛形と設定リファレンスで確認、再現は未実施）: `templates/notices/*.yaml` 4 件の題・手順・完了条件が日本語で、英語の設定でも `notice list` と `notice apply` に出る。明示した仕様だが、英語の利用者は手順を読めない。案: 英語の文を持たせ `output_locale` で選ぶ。
- S1（中・推測、再現は未実施）: executor・reporter・review-executor の定義は本文が日本語で、使う言語の指示が無い。英語の設定でも報告や result が日本語になりうる。案: `output_locale` の言語で書くと 1 文を足す。
- D1（低・確認）: `docs/en/specdojo/guides/` の 6 ファイルで、章の題で示す参照 11 か所がリンク先に無い題を指す。一覧は個票の「存在しない題を指す参照の一覧」にある。
- D2〜D8（低・確認）: Quick Start の画面の文の引用違い、用語集と違う訳（`deliverables catalog`・`item file`・`separate-repository layout`）、登録簿の `Status` と `State` の割れ、`Review the decision.` の訳、grade リファレンスの指摘の言語の食い違い、日本語だけの文書へのリンク。
- J1・J3（低・確認）: 英語の設定の `init` でも agent の定義と skill は日本語で入る（明示した仕様だが README・Quick Start では知らせていない）。coordinator と routine の手で写す例も日本語だけ。
- S2〜S4（低・推測、再現は未実施）: skill が案内するパスが `docs/ja/` に固定、日本語の見本と英語の文書の文字数の比較、設定リファレンスの `Other text is still output in Japanese` の説明。
- 重なり: 文書の訳は PJR-CYHR、CLI の表示の訳は PJR-C0HH と重なる。E1・E2・S3 はこの 2 つの epic の範囲には書かれていない。ほかの開いている項目は題名だけで判断した。
- 次のアクション: オーケストレーターが個票の「再現の手順」の E1・E2・J1・J2・S1 を流して確かめ、E1・E2・S1、J2・J1、D1〜D8 と S4、S2・S3・J3 の順で起票するかを決める。起票は行っていない。
- 適用外の検証: `npm run validate:history-links`（このリポジトリの package.json に validate:history-links が定義されていないため）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変更していないため）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9ED9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-9ED9` | `cli`      | `feature/night-1226-audit` | `exec/prj-0001-PJR-9ED9` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T19:02:59.074Z |
| `prj-0001:PJR-9ED9` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-9ED9` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T19:02:59.074Z |

<!-- markdownlint-enable MD013 -->
