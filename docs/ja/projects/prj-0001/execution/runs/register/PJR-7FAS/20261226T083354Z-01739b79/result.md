---
specdojo:
  id: prj-0001:xer-pjr-7fas-20261226t083354z-01739b79
  type: exec-result
  task_id: PJR-7FAS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7FAS/20261226T083354Z-01739b79/plan.md
  started_at: "2026-12-26T08:34:06.161Z"
  completed_at: "2026-12-26T13:28:12.998Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英語版の設定ガイドの `source_hash` を日本語版の今の内容に合わせて更新した。接頭辞の付いた名前と `token` の代入を見つける規則は、伏せ字と配布用の検査で同じであることを読み比べて確かめた。`cli:tools/check-evidence-secrets.mjs` はオーケストレーターが対応済みで、個票の対応結果もオーケストレーターが書くため、どちらにも触れていない。個票は読めないため、完了条件は再開の指示と前回の申し送りをもとに判断した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/shared/text.ts`: 変更
- `cli:templates/lefthook/tools/specdojo-evidence-scan.mjs`: 変更
- `cli:tests/src/shared/text.test.ts`: 変更
- `cli:tools/check-evidence-secrets.mjs`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 不具合修正）の文案: 実行記録の伏せ字と commit のときの検査が、`DB_PASSWORD`・`client_secret`・`AWS_SECRET_ACCESS_KEY` のように接頭辞の付いた名前と、`token` への代入を見つけるようにしました。`${NAME}` などの参照と仮の値は対象にしません。hook を使っている場合は、`npx specdojo config scaffold --lefthook --force` で `tools/specdojo-evidence-scan.mjs` を更新してください（PJR-7FAS）。
- 個票 PJR-7FAS の作業内容の表と対応結果は、再開の指示のとおりオーケストレーターが書く。executor は個票を読んでいないため、完了条件の文言との突き合わせも、個票を書くときに行ってほしい。
- 保護された設定の変更の案: project の `tools/specdojo-evidence-scan.mjs` は保護されているため変えていない。`cli:templates/lefthook/tools/specdojo-evidence-scan.mjs` の内容に置き換える。置き換えるまで、この project の commit のときの検査は古い規則のままになる。
- 選んだ理由（名前）: 名前の前の区切りを、英数字が前に無いことに変えた。`auth` だけは `require_auth` のような設定名に当たるため、`_` の後ろを対象にしない。`clientSecret` のような camelCase の接頭辞は対象外のまま。
- 選んだ理由（値）: `${NAME}`・`${{ ... }}`・山括弧の仮の値・`...`・`***` だけの値は対象外にした。`token` は値が 8 文字以上のときだけ対象とし、関数の呼び出し・`process.env`・URL・実行記録のロックの照合値を除いた。空白を含む引用符付きの `token` の値は、見つからないことがある。
- 誤検知の確認（前回の実行の結果）: 追跡中の実行記録 27,371 件を同等の正規表現で行単位に数え、新しい規則の一致は 0 件だった。検査スクリプトそのものでの走査は、今回も承認が要るため実行できていない。project の worktree で `node ../cli/templates/lefthook/tools/specdojo-evidence-scan.mjs --tracked` を実行して確かめてほしい。
- 検査を実行記録のほかへ広げる案（今回は変えていない）: 統合の commit で変えた全ファイルを検査する。前回の見込みでは、`cli` の `docs`・`src`・`tests/src` で名前付きの値が約 51 件、`token` が約 19 件当たる。広げるなら、変えた行だけを見ることと、テストと文書の例を除く許可の一覧が要る。
- 英語版ガイドの `source_hash` は、日本語版の今の内容（`a48ce541` で始まる値）に合わせた。統合までに日本語版が変わったときは、計算し直す必要がある。英語版への反映は、主な項目と見出しの数で確かめ、全文の対訳は照合していない。
- 作業用の `tmp/pjr7fas/check.mjs` は、実行にも削除にも承認が要るため、未実行のまま残っている。commit の対象外で、消してよい。
- 人の確認が必要: `node ../cli/templates/lefthook/tools/specdojo-evidence-scan.mjs --tracked`（executor の権限では承認が要り、実行できなかった。追跡中の実行記録で誤検知が 0 件であることを人が確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7FAS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7FAS` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-7FAS` | merged    | not applicable | `01a81d60a9d131e77bec784697aee9a4bf528cba` | 2026-12-26T13:28:44.162Z |
| `prj-0001:PJR-7FAS` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-7FAS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T13:28:44.162Z |

<!-- markdownlint-enable MD013 -->
