---
specdojo:
  id: prj-0001:pjr-4fzy-post-split-audit-cleanup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-07T03:53:54Z"
  due_on: null
  block_reason: "executor reported incomplete: specdojo-cli で指摘のうち 14 件を直した（SPL-07 は最初に直した。ほかは SPL-01・SPL-02・SPL-08・NAM-08・SPL-03・NEW-07・URL-05・OTH-04・STR-05/NEW-06・NEW-11・SOL-03、NAM-10 は一覧にした）。SPL-09 は別ブランチで済み。NEW-05…"
  derived_from:
    - PJR-6MVW
    - PJR-BNMA
---

# PJR-4FZY 移した後でよい監査の指摘をまとめて直す

## 1. 概要

PJR-6MVW（Fable）と PJR-BNMA（sol）の再監査、PJR-R2R4 の監査で「移した後でよい」とした低・中の指摘をまとめて扱う。分割の後に `specdojo-cli`・`specdojo-specdojo` のそれぞれで直す。PJR-S3PZ の作業 26。

## 2. 入力

- 利用者が 2026-12-07 に、PJR-S3PZ の作業 26 として起票を承認した。流すのは移した後

## 3. 完了条件

1. 次の指摘を、移した後のリポジトリで直すか、直さない理由を個票の対応結果に書く。各指摘の根拠は PJR-6MVW・PJR-BNMA・PJR-R2R4 の対応結果にある。
   - NAM-08: `watch/diagnoses/`・`grade/criteria/`・`grade/pipeline/`・`conventions/` を、plan・result ライフサイクルガイドの「記録の置き場と名前の一覧」に足す。
   - NAM-10: 1,000 行を超える `src/` のファイル（10 件）を、分ける候補として一覧にする。
   - URL-05: `project-move-guide.md`・`CHANGELOG.md` に残る古い URL を直す。
   - POL-05: `SECURITY.md`・issue と PR の雛形を置くかを決める。
   - OTH-04: 技術スタックの文書（`tsd-index.md`）の版の表記を今の依存にそろえる。
   - STR-05・NEW-06: `eslint.config.js` の `srcFeatureDirectories` に `migrations`・`notice`・`test-docs`・`trace` を足し、出た違反を直す。
   - NEW-05: `packages/docs-site/.vitepress/archive-links.ts` とそのテストを消し、`config.mts` の呼び出しを外す。
   - NEW-07: plan・result ライフサイクルガイドの `2.4.6.` を `2.4.5.` の後へ移し、番号の無い H5 の見出しを直す。
   - NEW-08: `tests/src/cli-verb-taxonomy.test.ts` を、横断テストなら `tests/repo/` へ移す。
   - NEW-09: `lefthook.yml` と vitest の記述ルールに残る、存在しない `scripts/` を消す。
   - NEW-11: 配布する `command-reference.md` から prj-0001 の個票への wikilink を本文の説明に替える。
   - SOL-03: ドキュメント構成ガイドに残る job run の `execution/jobs/` の古い説明を、ライフサイクルガイドへの参照にそろえる。
   - SOL-06: カタログの `evidence_refs` が指す re-export（`src/exec/exec.ts` など）を処理の本体へ替え、hash を取り直す。
   - SPL-01（PJR-S3PZ の対応結果 5.4）: `specdojo-docs-lint changed` が、commit の無いリポジトリで止まる。
   - SPL-02（同）: 見張りが、複数行の JSON の記録を 1 行ずつ読んで警告する。
   - SPL-03（同）: Job の checkpoint の seed の置き場（`execution/jobs/seeds/`）と名前（ミリ秒）が、記録の置き場と名前の決まりから漏れている。
   - SPL-04（同）: 拡張の親の検証（`repo: vscode`）が無い。
   - SPL-05（PJR-VC41）: 登録簿の event のファイルの 1 行目の `yaml-language-server` の schema のパス（`../../../../../../specdojo/schemas/v1/register-events.schema.yaml`）が、`specdojo-specdojo` では切れている。
   - SPL-06（2026-12-08 の PJR-JSEY の run）: `cli` を変えない `exec run --register` でも、`specdojo-cli` の `develop` に中身の無い merge の commit が入る（例: `6b0cbb4`・`539264b`）。
   - SPL-07（2026-12-09 の PJR-C9ST の run）: exec の agent の環境が設定する `SPECDOJO_REPO_*` があると、`tests/src/exec/run/pinned-rate-limit.test.ts`（opencode の `--agent` の検査）と `tests/src/exec/pipeline-e2e.integration.test.ts` が 10 件落ちる。変数を外すと通る。executor が手元で流すと失敗と報告して run が waiting になるため、テストを環境変数から切り離す。
   - SPL-08（2026-12-09）: `npx specdojo git --project prj-0001 -- -C <プロダクトリポジトリ> <引数>` が `Unknown project: prj-0001` で止まる。`-C` の先のリポジトリ（`specdojo-cli` は `projects` が空）の設定から project を引くため。運用メモと CLAUDE.md が指す、プロダクトリポジトリへの書き込みの入口が分割の後に使えない。
   - SPL-09（2026-12-09、S3PZ 作業 9）: `specdojo-cli` の `deploy.yml` の stable のビルドで、製品の文書から prj-0001 への wikilink 172 件が `[[...]]` のまま公開された（`[external-links]` の警告 174 件、`[project-nav]` 2 件）。CI が `external_projects` の `../specdojo-specdojo` を置いていないため。`source_url` も存在しない `develop` ブランチを指していた。直しは `specdojo-cli` の `feature/docs-site-project-repo-links`（`dff02c0`、未 push・保護された workflow と設定のため利用者の承認待ち）。next の版は `site/next` ブランチが無く組み立てられていない。
2. 量が多い指摘（NAM-10・SOL-06 など）は、別の todo に分けてよい。分けた場合はその ID を対応結果に書く。
3. 変えたリポジトリで、`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。
4. SPL-07 を最初に直す。Vitest の共通の setup で、`GIT_DIR` などと同じくテストの読み込みの前に `SPECDOJO_REPO_` で始まる環境変数を外し、`tests/repo/` の横断テストで確かめる。直すまでの間、executor が手元で流す単体テストは `SPECDOJO_REPO_` で始まる変数を外して流す。
5. SPL-09 は直しが `specdojo-cli` の `feature/docs-site-project-repo-links` にあるため、この項目では変えない。対応結果に「別ブランチで済み」と書く。
6. POL-05（`SECURITY.md`・issue と PR の雛形を置くか）は方針の判断のため、置く案と置かない案の利点と欠点を個票の対応結果と報告の `handoff` に書き、ファイルは置かない。
7. 保護された設定（`lefthook.yml`・`.specdojo/` の設定・`package.json`・workflow など。NEW-09 と SPL-04 が当たる）は executor が書き換えず、変更の案を個票の対応結果と報告の `handoff` に書く。反映は利用者の承認のもとオーケストレーターが行う。
8. `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
9. runner のコードを変えたときは、統合の後にオーケストレーターが dist を作り直して JSEY の smoke を流して確かめる。

## 4. 作業内容

| No  | 作業                                                                                            | 担当                  | 状態 | メモ |
| --- | ----------------------------------------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | SPL-07 を直す（Vitest の共通の setup で `SPECDOJO_REPO_` で始まる変数を外す）                   | executor              | open | -    |
| 2   | `specdojo-cli` の指摘（NAM・URL・OTH・STR・NEW・SOL・SPL-01〜03・05・06・08）を直すか理由を書く | executor              | open | -    |
| 3   | POL-05 と保護された設定（NEW-09・SPL-04）の案を書く                                             | executor              | open | -    |
| 4   | 量が多い指摘を分けたときは、分けた todo の ID を書く                                            | executor              | open | -    |
| 5   | 統合の後に確かめる（runner を変えたら JSEY の smoke）                                           | specdojo-orchestrator | open | -    |
| 6   | 保護された設定の案を、利用者の承認のもと反映する                                                | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
