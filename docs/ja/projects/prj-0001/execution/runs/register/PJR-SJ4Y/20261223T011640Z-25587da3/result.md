---
specdojo:
  id: prj-0001:xer-pjr-sj4y-20261223t011640z-25587da3
  type: exec-result
  task_id: PJR-SJ4Y
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SJ4Y/20261223T011640Z-25587da3/plan.md
  started_at: "2026-12-23T01:16:53.407Z"
  completed_at: "2026-12-23T01:27:27.008Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 4 組の英語版 5 件を原文と 1 文ずつ照合し、英語だけで通読して直した。意味・範囲・主体・足しすぎの直し 13 か所、読みやすさだけの直し 37 か所。構造・リンク・コードブロックは変えていない。個票の作業内容と対応結果を記入した。構造の検査と lint は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md`: 変更
- `cli:docs/en/specdojo/references/skill-reference.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更

## 3. 申し送り

- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）と Markdown の lint は executor から流していない。親の検証（`cli:test-docs`・`cli:lint-md-changed`・`cli:lint-fm-changed`・`lint-md-changed`・`lint-fm-changed`）に任せる。見出し・表の行数と列数・リンク・コードブロック・`translated_from` は変えておらず、英語版 5 件の行数も直す前と同じ（135・380・42・669・351 行）。
- 用語の警告の一覧は orchestrator が流して見る。
- 一時ファイルを消せなかった（削除のコマンドが許可されなかった）。プロジェクトリポジトリの worktree の `tmp/sj4y/rep.py`・`tmp/sj4y/a.json`・`tmp/sj4y/b.json` が残る。置換用に作ったが実行は許可されず、使っていない。`tmp/` は commit の対象外。
- 日本語の残り: `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md` の「分野」の章に 3 行残る（分野の日本語名 `継続的仕様工学` と愛称 `Spec道`、日本語の定義の文、読み方 `シー・スペック・イー`）。日本語名と日本語の定義そのものを定める章で、翻訳標準の「訳さないもの」（バッククォートの中の値は日本語のまま残す）に合わせた訳のまま残した。完了条件「日本語が残っていない」に対する例外として、訳すかどうかの判断が要る。ほかの 4 件は 0 行。
- 翻訳標準に足す決まりの案（個票の対応結果「翻訳標準・用語集に足す決まりの案」）: (1) 原文にない限定や時点の語（only・before it runs・from the second time on）と場所の具体化（画面を terminal にする）を足さない。(2)「A と B のつながり」は the link between A and B とし、修飾が最後の語だけにかかる並びは係り先が分かる形にする。(3) 適用・影響・同期・変更の「範囲」は scope とし、range は数値や区間にだけ使う。(4) 道具や概念の動きを説明する文は主語を残した平叙文で訳し、命令形にしない。
- 原文の側の誤りや食い違い（直していない。個票の対応結果に一覧）: イベントの版のガイドの「版を上げたときは」が何の版か不明、同じ文書の「段の `--dry-run` は…2 回目は書き換える件数が 0」が `--dry-run` の説明と合わない、常時稼働ホストのガイドの「本体の更新」の本体が不明、設定リファレンスの `antigravity` の行の deny の係り先が曖昧、考え方の文書の英語の定義の文が artifacts・discipline で用語集・本文（deliverables・field）と違う、同じ文書の表の列「読み」の中身が読みではない。
- 英語版がまだ無い参照先（英訳が入ったら章の名前を照合する）: `specdojo:command-reference-setup`（`Migration notices (notice)`・`doctor`・`devcontainer`・`devcontainer scaffold`）、`specdojo:command-reference-exec`（`routine`）、`specdojo:command-reference-orchestrator`（`guarded-push`）、`specdojo:timeline-design-guide`（章の名前は挙げていない）。
- 範囲の外で直していないもの: ほかの英語版の文書が今回の 5 件を指す表示名に、題名と違うものがある（`Always-on Host Development Guide (Japanese)` 1 か所、`Configuration Reference` 5 か所、`specdojo.config.json Reference` 5 か所、`Skill Reference` 1 か所）。
- cli の作業ツリーの git の状態（ブランチと HEAD）は、executor から git を流せず確かめていない。
- プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無く、個票の履歴リンクの検査は流せなかった（実行して Missing script を確かめた）。個票に Markdown リンクは書いておらず、参照は wikilink とインラインコードだけにしている。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い（実行して Missing script を確かめた））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SJ4Y` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SJ4Y` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-SJ4Y` | merged    | not applicable | `20641407a836d67c1bff74f536bfe6b82b574386` | 2026-12-23T01:28:05.969Z |
| `prj-0001:PJR-SJ4Y` | `vscode`   | `develop`              | `exec/prj-0001-PJR-SJ4Y` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:28:05.969Z |

<!-- markdownlint-enable MD013 -->
