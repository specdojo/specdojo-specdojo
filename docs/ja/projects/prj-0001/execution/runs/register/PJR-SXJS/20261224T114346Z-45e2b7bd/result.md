---
specdojo:
  id: prj-0001:xer-pjr-sxjs-20261224t114346z-45e2b7bd
  type: exec-result
  task_id: PJR-SXJS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SXJS/20261224T114346Z-45e2b7bd/plan.md
  started_at: "2026-12-24T11:44:01.184Z"
  completed_at: "2026-12-24T11:54:10.295Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `publish.mjs` に `--phase merge` / `--phase publish` を足し、どの流し方でも取り込んだ commit の `main` の検査が通るまでタグを打たないようにした。テスト・型の宣言・`CONTRIBUTING.md`・個票も更新した。単体テスト・型検査・lint は親の検証に委ね、executor では流していない。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:tests/tools/release-publish.test.ts`: 変更
- `cli:tools/release/publish.d.mts`: 変更
- `cli:tools/release/publish.mjs`: 変更

## 3. 申し送り

- skill への反映（保護されたファイル。indie の承認が要る）: `.agents/skills/prj-0001-release/SKILL.md` の手順 8 の公開スクリプトのコマンドを、「`node tools/release/publish.mjs --version &lt;版&gt; --phase merge --body &lt;PR本文ファイル&gt;` と、その後の `node tools/release/publish.mjs --version &lt;版&gt; --phase publish`（どちらも先に `--dry-run` で確認可）」に置き換える。
- skill への反映（同上）: 手順 9 の冒頭から「npm の承認の起動までを進める。」までを、次の文に置き換える。「利用者が `develop` で、端末から `node tools/release/publish.mjs --version &lt;版&gt; --phase merge --body &lt;PR本文ファイル&gt;` を流す。PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・取り込んだ commit の `main` の検査の確認まで進み、タグは打たずに終わる。続けて、表示された `node tools/release/publish.mjs --version &lt;版&gt; --phase publish` を流す。版を上げた package（`@specdojo/update` を含む）の軽量タグ作成と push・公開 workflow の完了待機・npm の承認の起動まで進む。`--phase` を省くと続けて最後まで進む。どの流し方でも、`main` の検査が失敗・取り消し・見つからないときはタグを打たずに止まる。段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる。」「利用者は npm の login」以降は変えない。
- 実際の GitHub では流していない。次のリリースで、`--phase publish --dry-run` と本番の順に確かめる。`gh` 2.46 に必要なオプションとフィールドがあることは、公開されているソースで確かめた。
- `main` の検査として見るのは、`main` への push で動く GitHub Actions の workflow だけである。Actions の外のサービスの検査を足したときは、読む対象に加える必要がある。
- `main` の検査を待つ上限は PR と同じ約 30 分である。`ci` の job の上限は 40 分のため、長引くと時間切れで止まることがある。同じコマンドで再開できる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無い。個票の参照は wikilink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SXJS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SXJS` | `cli`      | `feature/publish-phases` | `exec/prj-0001-PJR-SXJS` | merged    | not applicable | `ee2de65bf8fe55a1bb53ecf24160ca464e00a4dc` | 2026-12-24T11:54:56.291Z |
| `prj-0001:PJR-SXJS` | `vscode`   | `develop`                | `exec/prj-0001-PJR-SXJS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T11:54:56.291Z |

<!-- markdownlint-enable MD013 -->
