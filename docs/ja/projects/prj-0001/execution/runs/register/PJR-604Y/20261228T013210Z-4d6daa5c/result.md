---
specdojo:
  id: prj-0001:xer-pjr-604y-20261228t013210z-4d6daa5c
  type: exec-result
  task_id: PJR-604Y
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-604Y/20261228T013210Z-4d6daa5c/plan.md
  started_at: "2026-12-28T01:32:24.463Z"
  completed_at: "2026-12-28T01:42:44.769Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- `nfr-performance` の rulebook の「位置づけ」の表を `sac-*`（受入条件を設ける場合は必須）と `cbt-contracts`（必須）の 2 行に分け、英語版と翻訳元のハッシュをそろえた。PJR-5WRB の D2〜D4・F1〜F4 と PJR-RS77 の 3 件は今の本文で意図どおりで、新しい食い違いは無い。14 種とも「確定してよい」と判定し、判定の表・選ぶことがあるもの 2 件・CHANGELOG に書く事項を個票の対応結果に書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更

## 3. 申し送り

- 判定: 非機能要件の型 9 種と契約テストの型 5 種の 14 種とも「確定してよい」。「indie が決める」に当たる型は無い。理由つきの表は個票の「型ごとの判定」にある。recipe の要否（PJR-SQNJ）と template の追加は判定に含めていない。
- 選ぶことがあるもの 1: `nfr-usability` と `nfr-security-safety` の rulebook は「関連ドキュメント導線」の受入条件に `sac-*` への導線を条件なしで挙げ、`nfr-index` の「受入条件を設ける場合は `sac-*`」と合わない。案 A（お勧め）は今のまま確定する。案 B は 2 種の文に「受入条件を設ける場合」を足す。決まりを緩める向きの変更で、確定の後でも行える。
- 選ぶことがあるもの 2: `cbt-contracts` の rulebook の「検査の母集団と対象外」の良い例が、要求の文書をコードスパン（`sac-checkout`）で書いており、列の決まり「文書の ID（wikilink）」とそろっていない。道具は先頭のコードスパンも文書として読むため、例のとおりに書いても正しく読まれる。案 A（お勧め）は今のまま確定し、次に rulebook を直す機会にそろえる。案 B は確定の前に日英の各 1 行を直す。
- CHANGELOG に書く事項: 区分「修正」。文案「非機能要件の型 `nfr-performance` で、「位置づけ」の表の `sac-*` と `cbt-contracts` の行を分け、`sac-*` を「受入条件を設ける場合は必須」にしました。」PJR-DYN7 の文案（`sac-*` の必須の扱いの食い違いを直した）に含めて 1 つの項目にしてよく、その場合に足す文は無い。すでに型を使っている利用者への影響は無い。
- 検証の限界: PJR-5WRB の対応結果の本文は残っておらず、実行記録の `evidence.json` の申し送りの要旨と PJR-DYN7 の対応結果を基準にした。行番号つきの直し方の案とは突き合わせていない。
- 検証の限界: `specdojo test-docs` の実行はこの環境では承認が要り流していない。道具の読み方は `cli:src/test-docs/cbt/contracts.ts`・`cli:src/test-docs/tags.ts`・`cli:src/test-docs/requirements.ts` を読んで型の決まりと突き合わせた。実際に読ませる確認は PJR-XVJM の結果に依っており、その後に型の本文は変わっていない。
- 英語版の翻訳元のハッシュは、`nfr-*` 18 件と `cbt-*` 20 件の日本語版の `sha256sum` と英語版の `source_hash` を並べて一致を確かめた。`index stale-translations` は流していない。
- 作業用の `tmp/pjr-604y-check.mjs` が project の作業ツリーに残っている。実行も削除も承認が要り行えなかった。`tmp/` は commit の対象外である。
- 個票の作業内容の表は、起票時の雛形の行がこの見直しの作業に合わなかったため、実際に行った作業の 4 行に書き換えて `done` にした。
- cli の作業ツリーの `git status` は承認が要り実行できなかった。cli で変更したのは `nfr-performance` の rulebook の日英 2 ファイルだけで、vscode は変更していない。
- 次のアクション: indie が 14 種の確定（`ready`）を判断する。「選ぶことがあるもの」の 2 件は、案 A なら作業は無い。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い。個票に Markdown リンクが無いことは grep で確かめた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-604Y` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-604Y` | `cli`      | `feature/next-0230` | `feature/nfr-cbt-kata-recheck` | merged    | not applicable | `0d95b11d60c455236c40496bc41dd5f8b28309d5` | 2026-12-28T01:43:24.247Z |
| `prj-0001:PJR-604Y` | `vscode`   | `develop`           | `feature/nfr-cbt-kata-recheck` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T01:43:24.247Z |

<!-- markdownlint-enable MD013 -->
