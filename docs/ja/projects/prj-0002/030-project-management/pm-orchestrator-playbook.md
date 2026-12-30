---
specdojo:
  id: prj-0002:pm-orchestrator-playbook
  type: project
  status: draft
  rulebook: specdojo:pm-orchestrator-playbook-rulebook
  supersedes: []
---

# prj-0002 のオーケストレーター運用メモ

## 1. 目的と適用範囲

prj-0002 は、specdojo-lp（`../specdojo-lp`）を作り、公開し、保つためのプロジェクトである。本書は、配布されたオーケストレーターの指示の本文に、prj-0002 に固有の決まりを足す。一般的な進め方は本文に従い、ここでは再掲しない。

- 扱う範囲と扱わない範囲は「prj-0001 との分担」に書く。
- 2026-11-29 に indie が決めた分担をもとに書いた。分担を変えるとき、または specdojo-assets の project ができたときに書き直す。
- 「リリースの手順」は、2026-11-29 に indie が決めた進め方をもとに書いた。
- 「保護された設定の扱い」は、2026-11-29 に LP の run で止まった事例をもとに書いた。「止まったときの再開」と「close の前の確かめ方」は、2026-12-10 に LP の検査を親の検証にした後の run（PJR-B3W9・PJR-RF1S）をもとに書き直した。
- 「ブランチと置き場」と「prj-0001 との分担」の置き場の記述は、2026-12-09 に prj-0002 を specdojo-specdojo へ移した後の構成（prj-0001:PJR-S3PZ、引き継ぎ PJR-479C）と indie の判断をもとに書いた。
- 「prj-0001 との分担」の共有の設定の受け取り方と、「リリースの手順」の送る範囲の確かめ方は、2026-12-30 に共通の `main` を取り込み specdojo を 0.23.0 に上げた後の構成（PJR-P0ZF）をもとに書き直した。
- ほかの章は、まだ書いていない。

## 2. agent の使い分けと癖

_TODO_: 難しさごとの既定の振り分けの正本（設定ファイル）を参照し、使わない agent とその理由を書く。値は再掲しない。

| agent            | 癖・制約 | 対応   |
| ---------------- | -------- | ------ |
| _AGENT_NICKNAME_ | _TODO_   | _TODO_ |

## 3. 実行の運び方

_TODO_: 列の組み方を書く。起動の例を 1 つ示す。

```bash
_TODO_
```

- _TODO_: 並べる本数の上限と根拠、直列にする作業（文書サイトのビルド、grade など）、列の予約の仕方を書く。回避策には直す側の項目 ID を添える。

## 4. 止まったときの再開

specdojo-lp の検査（format-check・lint-md・lint-ts・typecheck・build）は、`projects.prj-0002.run.parent_validations` で親の検証として流れる（PJR-B3W9、2026-12-10 に PJR-RF1S の run で確かめた）。executor の sandbox では LP の検査を流せず、executor は `not_run` と記録するが、runner はそれで止まらない。2026-11-29 の回避策（orchestrator が sandbox の外で検査を流してから再開する）は要らない。

| 止まり方                                                                   | 原因の例                                                                                                                                | 再開の仕方                                                                                                                                                  |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `parent validation failed: specdojo-lp:<id>`                               | executor は LP の検査を流せないため、整形などの違反が親の検証で初めて分かる。prettier の折り返しの位置の違い（PJR-RF1S、2026-12-10）    | run の記録の親の検証のログで違反の箇所を読み、`--resume --resume-from executor --resume-note` で直し方を具体的に指示する（prettier が求める行の形など）     |
| `resumed executor target path is absent from the cumulative worktree diff` | executor から再開した run で、executor が `target_coverage` に specdojo-lp のファイルをリポジトリ名なしで書いた（PJR-RF1S、2026-12-10） | 成果物を変えないことと、`target_coverage` の specdojo-lp のファイルを `specdojo-lp:<path>` の形で書くことを `--resume-note` で指示し、executor から再開する |

## 5. close の前の確かめ方

- specdojo-lp を変えた項目は、統合の後に specdojo-lp の `develop` で、変わった文言を完了条件と照らして読み、統合前からの差分が完了条件で許したファイルだけであることを確かめる。
- 親の検証の LP の検査が passed でも、統合の後に specdojo-lp で `npm run format:check`・`npm run lint:md`・`npm run lint:ts`・`npm run typecheck`・`npm run build` を流し直す（PJR-RF1S、2026-12-10）。
- executor が LP の検査を `not_run` や `requires_human` と報告しても、親の検証の結果を正とする。違いは個票の対応結果に書く。
- _TODO_: LP 以外の項目（prj-0002 の文書だけを変える項目など）の確かめ方は、まだ書いていない。

## 6. 保護された設定の扱い

agent が書けない設定の範囲は、`.specdojo/claude/` の executor の権限の設定を正とする。prj-0002 で次のことが分かっている。

- `Edit(./package.json)` を拒む規則は、specdojo-lp の `package.json` にも当たる。executor は `package.json` を変えられず、未完了と報告して止まる（PJR-AEDP、2026-11-29）。
- 変更の案が出ていないため、`exec handoff apply` は使えない。
- `package.json` を変える todo は、起票のときに経路を決める。
  - 1 つ目の経路: 利用者の承認のもと、orchestrator が specdojo-lp の `feature/prj-0002/<topic>` で直接直し、`develop` へ `--no-ff` で取り込む。
  - 2 つ目の経路: 完了条件に、`package.json` の変更の案を個票の対応結果と報告の `handoff` に書かせると書き、反映は利用者の承認のもとで行う。
- 直接直したときは、統合されない run の worktree を `exec worktree remove --force --delete-branch` で片付け、作業内容と対応結果に対応の経路を書いて close する。

## 7. 登録簿項目の完了条件の書き方

- LP の検査は親の検証として流れるため、完了条件には「specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る」と書く。executor に流させない。sandbox で流せないときの記録は `not_run` でも止まらない（「止まったときの再開」）。
- 並べて流すときの衝突を避ける決まりは、まだ書いていない。

## 8. 落とし穴

- _TODO_: 任意。ほかの章に属さない、起きた事例と避け方を書く。書くことがなければ章を消し、番号を詰める。

## 9. リリースの手順

LP のリリースとは、specdojo-lp の `develop` を `main` へ取り込み、本番へ配置することである。prj-0001 と同じく、リリースごとに todo を起票し、`exec run --register` で流す（indie の決定、2026-11-29）。CHANGELOG の書き方と、`develop`・`main` の運用は specdojo-lp の README を正とし、ここでは繰り返さない。

`develop` の push と、PR の作成・`main` へのマージは、オーケストレーターが利用者の承認を得て行う（indie の決定、2026-12-27）。配布された指示の「PR 作成は行わず利用者へ引き渡す」に対する、specdojo-lp だけの例外とする。承認は公開のたびに得て、前の公開の承認を使い回さない。

1. 公開する項目がすべて close されていることを確かめ、specdojo-lp の `develop` を push する。`npx specdojo push-range --project prj-0002 --repo specdojo-lp` で範囲を示し、承認を得てから送る。
   - 次へ進む条件: `origin/main..origin/develop` に、公開する変更だけがある。
2. PR の作成とマージの承認を得て（手順 1 の承認と一緒に聞いてよい）、`gh pr create` で `develop` から `main` への PR を作る。Cloudflare の検査（Workers Builds）が成功したら、`gh pr merge --merge --match-head-commit <承認を得た commit>` でマージする。
   - 検査が失敗したとき、または PR の範囲が承認を得たものと違うときは、マージせずに利用者へ伝える。
   - 反映には 1〜2 分かかり、その間は 404 や表示の崩れが出ることがある。反映が終わってから <https://specdojo.org/> の変えたページを開いて確かめる。
   - 次へ進む条件: 本番で変更を確かめ、PR の番号と、確かめた日（公開日）を利用者へ伝えている。
3. リリースの todo を起票する。タイトルは「specdojo-lp の公開済み変更を CHANGELOG の `<公開日>` 節へ移す」、優先度は medium、難しさは easy、担当は BA とする。完了条件は PJR-0YVR に倣い、次を含める。
   - 公開済みの範囲は、PR の merge commit と照らして確かめる。公開日は手順 2 で確かめた日を使い、commit の日から推測しない。
   - 変えてよいのは、LP の `CHANGELOG.md` と個票の対応結果だけとする。LP で `npm run lint:md` と `npm run format:check` が通る。
4. `exec run --register <PJR-XXXX> --worktree` で流す。
   - 次へ進む条件: 統合した後の CHANGELOG の差分が、移した項目と空の `## Unreleased` だけで、検査が通る。オーケストレーターが確かめてから close する。
5. 手順 1 と同じく、承認を得て specdojo-lp の `develop` を push する。CHANGELOG を移した変更は、次のリリースで `main` に入る。

## 10. prj-0001 との分担

prj-0002 の作業ツリーはプロジェクトの文書のリポジトリ specdojo-specdojo にあり、prj-0001 と同じリポジトリを使う。prj-0002 で変えるのは specdojo-lp と prj-0002 の記録だけとする（indie の決定、2026-11-29）。

| 対象                                                                                                                                               | 扱う project                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| specdojo-lp の変更                                                                                                                                 | prj-0002                                 |
| prj-0002 の登録簿・実行の記録・prj-0002 だけに効く設定（`specdojo.config.json` の prj-0002 の項など）                                              | prj-0002                                 |
| specdojo 本体の修正（specdojo-cli・specdojo-vscode と、specdojo-specdojo の共有の設定（`exec-defaults.yaml`・agent の定義・`package.json` など）） | prj-0001                                 |
| specdojo-assets の変更                                                                                                                             | 別に作る project（できるまでは扱わない） |

- prj-0002 の作業で specdojo 本体の修正が要るとわかったら、prj-0002 の側では直さず、prj-0001 の登録簿へ `register add --project prj-0001 --commit` で起票する。
- prj-0001 の同期ブランチの設定は prj-0002 を知らないため、起票で `--from prj-0002:<PJR-XXXX>` は使えない。由来は起票の入力に書く。
- specdojo-specdojo の共有の設定は `main` に置き、`main` から切ったブランチで直して、`main` から prj-0002 の develop へ取り込んで受け取る。prj-0002 の develop は `main` へ取り込まない（project の文書がほかの project へ広がるため）。
- `specdojo.config.json` の prj-0002 の `repos` に specdojo-assets が残っていても、prj-0002 では specdojo-assets を変えない。`repos` から外すかは、specdojo-assets の project を作るときに決める。
- 本体の修正にあたる項目を prj-0002 で起票していたら、prj-0001 に起票し直し、prj-0002 の項目は移した先を書いて reject する。
- prj-0002 の develop の設定は、prj-0002 を主（`current_project`）にし、prj-0001 を `external_projects.prj-0001`（置き場 `../specdojo-specdojo`）として宣言する（PJR-7QR8、2026-12-05。置き場は 2026-12-09 の移動で変えた）。`--project` を付けないコマンドは prj-0002 を相手に動く。
- 主の作業ツリー `specdojo-specdojo` が prj-0001、linked worktree の `specdojo-prj-0002` が prj-0002 を扱う。外部の project の置き場は linked worktree でも主の作業ツリーから解決されるが、`../specdojo-specdojo` は主の作業ツリーそのものを指すため、手元の設定（`.specdojo/specdojo.local.config.json`）は要らない（2026-12-09 に prj-0001 への起票 PJR-AP0P で確かめた）。
- `main` を取り込むときに `.specdojo/specdojo.config.json` が衝突したら、prj-0002 の側を残し、prj-0002 を主にする形を保って解く。

## 11. ブランチと置き場

prj-0002 の統合ブランチは、specdojo-specdojo の `project/prj-0002/develop` である（2026-12-09 の移動、prj-0001:PJR-S3PZ）。旧リポジトリ specdojo/specdojo の `project/prj-0002/develop` は凍結し、手元の旧 worktree は `../specdojo-prj-0002-old-repo` に残している。旧リポジトリでは作業しない。

| リポジトリ        | 統合ブランチ               | 変更を入れるブランチ                                                   |
| ----------------- | -------------------------- | ---------------------------------------------------------------------- |
| specdojo-specdojo | `project/prj-0002/develop` | `feature/prj-0002/<topic>`                                             |
| specdojo-lp       | `develop`                  | `feature/<topic>`                                                      |
| specdojo-assets   | `develop`                  | `feature/<topic>`（specdojo-assets の project ができるまでは扱わない） |

- 進め方は git flow とする（indie の判断、2026-12-09）。登録簿の記帳は `register ... --commit` で専用ブランチへ送り、develop へは `register branch-merge` で取り込む（下の同期の項）。自分で書く変更は上の表のブランチを切って commit し、確かめてから統合ブランチへ `--no-ff` で取り込む。
- `exec run --register` は specdojo-lp の変更を、specdojo-lp の `develop` へ統合する。
- GitHub の ruleset `block-deletion-and-force-push` は `project/prj-*/develop` に効き、`project/prj-0002/develop` の削除と force push を止める。
- prj-0002 の project の文書は、specdojo-specdojo から公開する projects.specdojo.org で読む（<https://projects.specdojo.org/ja/projects/prj-0002/>、prj-0001:PJR-56GF）。docs.specdojo.org には載らない（2026-12-11、prj-0001:PJR-2TQS）。
- specdojo-lp の製品の文書（`docs/ja/product/`）は、docs.specdojo.org の「プロダクト: lp」の区画に載る。specdojo-cli の `deploy.yml` が specdojo-lp の既定のブランチから取り込む（prj-0001:PJR-2TQS・PJR-MJMJ）。0.19.0（2026-12-19）から stable（<https://docs.specdojo.org/ja/product/specdojo-lp/>）にも載る（200 を確かめた）。
- prj-0002 は 2026-12-20 から登録簿の同期（`sync`）を使う（PJR-WJAA で indie が決定、準備は PJR-DJK7）。2026-12-09 の「使わない」という判断を改めた。理由は、同期が無いとほかの project からの起票が prj-0002 の作業ツリーの今のブランチへ直接 commit され、作業中の feature ブランチや run の統合とぶつかるおそれがあるため。
  - 記帳（`register ... --commit` と run の記帳）は `project/prj-0002/sync/register` へ commit され、specdojo が承認なしに origin へ push する。schedule の実行イベントは `sync/exec-events`、routine の報告は `sync/routine-reports` に載る。
  - develop で個票・イベントを直接変えない（pre-commit の `register-branch-guard` が止める）。develop の作業の前と、develop を push する前に `npx specdojo register branch-merge --project prj-0002` で取り込む。exec run は自分で取り込む。
  - develop で設定・workflow・hook を変えて push した後は、`npx specdojo register branch-refresh --project prj-0002 --dry-run` で確かめてから流し、専用ブランチへ届ける。専用ブランチへ develop を手で merge しない。
