---
specdojo:
  id: prj-0001:xer-pjr-3rd4-20261228t051516z-845be172
  type: exec-result
  task_id: PJR-3RD4
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3RD4/20261228T051516Z-845be172/plan.md
  started_at: "2026-12-28T05:15:35.157Z"
  completed_at: "2026-12-28T05:31:52.747Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 標準 7 件を全文読み、判定（確定してよい 3・直してから確定 1・indie が決める 3）、決めること 3 件、指摘 10 件、問題が無かった観点、確かめられなかったことを個票の対応結果に書いた。変更は個票 1 件だけで、cli と vscode は変えていない。使い捨てのリポジトリでの再現はできず、指摘は標準・schema・実装の読み直しで確かめた。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: `git-branching-standard` は indie が決める、`id-and-file-naming-standard` は直してから確定、`schema-versioning-standard`・`translation-standard`・`job-definition-standard` は確定してよい、`people-and-organization-definition-standard` は indie が決める、`test-document-scope-standard` は indie が決める（`deprecated` のため確定の対象にするか）。理由と要点は個票の「判定と要点」にある。
- 決めること D-1: 単独運用で `main` へ昇格するときの承認。`git-branching-standard.md` の 245 行・312 行・318 行は作成者以外の承認を運用規模によらず求め、承認者のいない単独の利用者は昇格できない。お勧めは、単独運用の間は merge commit の方式と検査の合格を守れば本人の確認で昇格できると明記する案 B。
- 決めること D-2: 標準の 8 つのほかにロールを足せるか。`people-and-organization-definition-standard.md` の 93〜102 行は足す目安を書くが、`pm-roles.schema.yaml` の 96 行の `enum` と `--owner` は 8 つだけを受け付ける。お勧めは 8 つに固定すると書いて確定する案 A（後から広げるのは互換を保てる）。
- 決めること D-3: `test-document-scope-standard` は `status: deprecated` で、`specdojo kata confirm` は `draft` しか上げない。お勧めは確定の対象から外して `deprecated` のまま置く案 A。
- 公開の前（`ready` に上げる前）に直す指摘 3 件: G-1（`git-branching-standard.md` の 51 行・54 行。常設 worktree の名前を 5 つに限るが起動スクリプトは任意の名前を受け、npm package に入らない）、I-1（`id-and-file-naming-standard.md` の 570〜579 行。予約語の表に使っていない `rules` があり、型のサフィックスの一覧と合わない）、P-1（`people-and-organization-definition-standard.md` の 199・201・212・231 行。定義の無い「最小運用・標準運用・拡張運用」で必須の範囲を決めている）。
- 次の版で直す指摘 7 件: I-2（置き場の `&lt;種類&gt;s` が `philosophy/` に当たらない）、I-3（分割した文書と `defaults/` の local-id の例外が無い）、I-4（必須の「禁止事項」の章が `NGパターン` になっている）、I-5（prefix の表の `exec-strategy-` と `pm-decision-log` に rulebook が無い）、T-1（YAML と `exec-templates` の翻訳が適用範囲と翻訳元の版の決まりから抜けている）、J-1（記述例の nickname が別名）、P-2（WBS の置き場が分からない）。この個票では直しておらず、直すときは別の個票にする。
- `_ASSUMPTION_:` 完了条件の重さの「公開の前に直す」は「`ready` に上げる前に直す」と読んだ。
- 確かめられなかったこと: 使い捨てのリポジトリでの再現（sandbox では specdojo-cli を対象にした検査のコマンドと、書式を指定した `git log` に承認が要り、OS の一時の置き場へ書けなかった）。記述例の YAML の schema の検査、英語版の `specdojo-docs-lint translation-structure`、specdojo-cli の `main` の実際の保護の設定と昇格の承認の実績、`schema-versioning-standard` の modeline の無い YAML のエラーと `@specdojo/update` の動き。指摘は標準・schema・実装の読み直しで確かめた。
- 個票の完了条件に従い、全件のテストと lint は executor で流していない。標準の `status` は変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3RD4` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                  | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-3RD4` | `cli`      | `feature/next-0230` | `feature/standards-confirm-review-operation` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T05:32:31.438Z |
| `prj-0001:PJR-3RD4` | `vscode`   | `develop`           | `feature/standards-confirm-review-operation` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T05:32:31.438Z |

<!-- markdownlint-enable MD013 -->
