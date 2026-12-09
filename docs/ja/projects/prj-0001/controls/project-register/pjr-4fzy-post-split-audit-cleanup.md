---
specdojo:
  id: prj-0001:pjr-4fzy-post-split-audit-cleanup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-07T03:53:54Z"
  due_on: null
  completed_at: "2026-12-09T12:21:19Z"
  conclusion: 移した後の監査の指摘 23 件を、直す・分ける・別ブランチで済みに振り分けた。保護された設定と POL-05 は利用者の承認で反映し、各 develop へ取り込んだ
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

| No  | 作業                                                                                            | 担当                  | 状態 | メモ                                                                                                                           |
| --- | ----------------------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | SPL-07 を直す（Vitest の共通の setup で `SPECDOJO_REPO_` で始まる変数を外す）                   | executor              | done | `cli:tests/setup/git-environment.ts` と `cli:tests/repo/vitest-config.test.ts`                                                 |
| 2   | `specdojo-cli` の指摘（NAM・URL・OTH・STR・NEW・SOL・SPL-01〜03・05・06・08）を直すか理由を書く | executor              | done | 直したものと理由は「指摘ごとの扱い」。NEW-05・NEW-08 のファイルの削除・移動はオーケストレーターが済ませ、再開の run で確かめた |
| 3   | POL-05 と保護された設定（NEW-09・SPL-04）の案を書く                                             | executor              | done | 「方針の判断と保護された設定の案」                                                                                             |
| 4   | 量が多い指摘を分けたときは、分けた todo の ID を書く                                            | executor              | done | 分けた: PJR-K02Q（NAM-10）・PJR-8FG8（SOL-06）・PJR-VYYF（SPL-05）・PJR-F8KT（SPL-06）                                         |
| 5   | 統合の後に確かめる（runner を変えたら JSEY の smoke）                                           | specdojo-orchestrator | done | JSEY の smoke で確かめた                                                                                                       |
| 6   | 保護された設定の案を、利用者の承認のもと反映する                                                | specdojo-orchestrator | done | 利用者の承認（2026-12-09）で反映した（対応結果）                                                                               |

## 5. 対応結果

2026-12-09 の executor の run で `specdojo-cli` を直した。`specdojo-specdojo` はこの個票だけを変えた。SPL-07 を最初に直し、それ以降の単体テストは `SPECDOJO_REPO_` で始まる変数が残る agent の環境のまま流して通った。再開の run（2026-12-09）では、オーケストレーターが済ませた NEW-05 の削除と NEW-08 の移動を確かめた。移したテストと docs-site のテストは executor の sandbox から起動できなかったため、親の検証（`cli:test-unit`）で確かめる。

### 5.1. 指摘ごとの扱い

| 指摘           | 扱い       | 内容                                                                                                                                                                                                                                                                |
| -------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPL-07         | 直した     | `cli:tests/setup/git-environment.ts` で `SPECDOJO_REPO_` で始まる変数を消す。`cli:tests/repo/vitest-config.test.ts` に確かめるテストを足した                                                                                                                        |
| NAM-08・SPL-03 | 直した     | ライフサイクルガイドの「記録の置き場と名前の一覧」に、時刻と乱数の規則によらない記録の表（`conventions/`・`watch/diagnoses/`・`grade/criteria/`・`grade/pipeline/`・`jobs/seeds/`）を足した。seed の名前（ミリ秒）は今の名前を保つ例外として書き、改名はしない      |
| NAM-10         | 一覧にした | 1,000 行を超えるファイルは今は 9 件（「NAM-10 の分ける候補」）。分けるのは別の項目にする                                                                                                                                                                            |
| URL-05         | 直した     | `project-move-guide.md` の `source_url` を、今の既定のブランチ `project/prj-0001/develop` へ直した。`CHANGELOG.md` は変えない（「CHANGELOG に書く事項」）                                                                                                           |
| POL-05         | 案を書いた | ファイルは置かない（「方針の判断と保護された設定の案」）                                                                                                                                                                                                            |
| OTH-04         | 直した     | `tsd-index.md` の版を今の依存（TypeScript 6・Commander 15・js-yaml 5・dotenv 18・markdownlint-cli 0.50・Mermaid CLI 12 など）にそろえた                                                                                                                             |
| STR-05・NEW-06 | 直した     | `eslint.config.js` の `srcFeatureDirectories` に 4 つを足した。`src/**/*.ts` の ESLint はエラー 0 件（警告 54 件は `max-lines` などの既存）                                                                                                                         |
| NEW-05         | 直した     | `config.mts` から `archive-links` の import と呼び出しを外した。`packages/docs-site/.vitepress/archive-links.ts` と `tests/packages/docs-site/archive-links.test.ts` はオーケストレーターが `git rm` した。`specdojo-cli` に `archive-links` への参照は残っていない |
| NEW-07         | 直した     | 番号の無い H5 を `2.4.5.` の H4 にし、リポジトリを分けるときの節を `2.4.7.` として `2.5.` の前へ移した                                                                                                                                                              |
| NEW-08         | 直した     | 複数の機能の command の登録を横断して確かめるテストのため、オーケストレーターが `tests/repo/cli-verb-taxonomy.test.ts` へ `git mv` した。import の深さは同じで中身は変えていない                                                                                    |
| NEW-09         | 案を書いた | 保護された設定のため案だけ（「方針の判断と保護された設定の案」）                                                                                                                                                                                                    |
| NEW-11         | 直した     | `command-reference.md` の prj-0001 の個票への wikilink を、bwrap のエラー文と原因の説明に替えた。配布する文書に prj-0001 への wikilink は残っていない（`docs-structure-guide.md` の記法の例のインラインコードを除く）                                               |
| SOL-03         | 直した     | ドキュメント構成ガイドの `execution/jobs/` の説明を、ライフサイクルガイドの「記録の置き場と名前の一覧」への参照に替えた                                                                                                                                             |
| SOL-06         | 分ける     | カタログの 65 件の参照の置き換えと hash の取り直しは量が多く、別の項目にする                                                                                                                                                                                        |
| SPL-01         | 直した     | `lint-changed.mjs` は HEAD が無いとき `git ls-files --cached` を HEAD からの追加として扱う。`cli:tests/tools/lint-changed.test.ts` に 2 件を足した                                                                                                                  |
| SPL-02         | 直した     | `watch/events/` のファイルは 1 ファイル 1 件の JSON として読む（`parseWatchEventFile`）。昔の `watch-events.jsonl` は行ごとのまま。`cli:tests/src/exec/watch-scan.test.ts` に 2 件を足した                                                                          |
| SPL-04         | 案を書いた | 保護された設定のため案だけ（「方針の判断と保護された設定の案」）                                                                                                                                                                                                    |
| SPL-05         | 分ける     | 「残課題」に直し方の案を書いた。登録簿の event を書くすべての入口と、同期ブランチの既存の event の 1 行目に効くため別の項目にする                                                                                                                                   |
| SPL-06         | 分ける     | 「残課題」に調べた範囲を書いた。原因を `specdojo-cli` の履歴で確かめる必要がある                                                                                                                                                                                    |
| SPL-08         | 直した     | `specdojo git` は、`-C` の先の設定が選んだ project を宣言していないとき、コマンドを打った作業ツリーの設定で lock を取る。`cli:tests/src/git/git.integration.test.ts` に 1 件を足した                                                                                |
| SPL-09         | 別ブランチ | 別ブランチで済み（`specdojo-cli` の `feature/docs-site-project-repo-links`）。この項目では変えない                                                                                                                                                                  |

### 5.2. NAM-10 の分ける候補

`npx eslint 'src/**/*.ts'` の `max-lines`（空行・コメントを除く）で 1,000 行を超えるファイル。監査のときの 10 件から `src/job/job.ts` などが外れ、9 件になった。

| ファイル                            | 行数  |
| ----------------------------------- | ----- |
| `src/shared/specdojo-config.ts`     | 1,279 |
| `src/exec/reporter.ts`              | 1,154 |
| `src/dashboard/dashboard.ts`        | 1,132 |
| `src/exec/run/job.ts`               | 1,101 |
| `src/exec/run/schedule-task.ts`     | 1,087 |
| `src/register/create-commands.ts`   | 1,058 |
| `src/exec/run/register-worktree.ts` | 1,054 |
| `src/exec/results.ts`               | 1,020 |
| `src/exec/parent-validation.ts`     | 1,018 |

### 5.3. 方針の判断と保護された設定の案

POL-05（`SECURITY.md`・issue と PR の雛形を置くか）は利用者が決める。ファイルは置いていない。

- 置く案: 脆弱性の報告先（GitHub の private vulnerability reporting など）が明らかになり、公開の issue に脆弱性が書かれるのを防げる。雛形で再現手順・版・環境がそろう。欠点は、窓口を実際に見る運用が要ることと、雛形の保守が増えること。
- 置かない案: 今の 1 人の開発では保守が増えない。欠点は、npm で公開しているのに報告先が分からず、脆弱性が公開の issue に書かれうること。GitHub の Security タブにも方針が出ない。
- 中間の案: `SECURITY.md` だけを置き、報告先を private vulnerability reporting にする。雛形は後で決める。

NEW-09（保護された設定。反映はオーケストレーター）:

- `specdojo-cli` の `lefthook.yml` の 56 行目の glob から `scripts/**` を消す（`{src/**,tests/**,tools/**,packages/docs-lint/**,tsconfig*.json}`）。
- `.github/instructions/vitest.instructions.md` の配置の例の `scripts/validate-templates.ts`・`tests/scripts/validate-templates.test.ts` を、`tools/lint-mermaid.mjs`・`tests/tools/lint-mermaid.test.ts` に替える。同じ文書の「ファイル I/O と一時ディレクトリ」の共通 setup の箇条に、`SPECDOJO_REPO_` で始まる変数も test module の読み込みの前に外すことを足す（SPL-07）。
- `specdojo-specdojo` の `.specdojo/exec-defaults.yaml` の `test-integration`・`typecheck`・`test-unit` の `paths` に残る `scripts` も消す。

SPL-04（拡張の親の検証。保護された設定）:

- `specdojo-vscode` の `package.json` は `compile`・`test`・`lint` だけで、親の検証の固定の id が流す `typecheck`・`lint:ts`・`test:unit` が無い。先に `typecheck`（`tsc -p ./ --noEmit`）・`lint:ts`（今の `lint` と同じ）・`test:unit`（今の `test` と同じ）を足す。
- その後、`.specdojo/exec-defaults.yaml` の `parent_validations` に `repo: vscode` の `typecheck`・`lint-ts`・`test-unit` を足す。`paths` は `'{src,test}/**'`・`tsconfig*.json`・`package.json` を案とする。

### 5.4. CHANGELOG に書く事項

`specdojo-cli` の `CHANGELOG.md` の次の版の節に書く文案。

- 区分「Fixed」: `specdojo git -- -C <リポジトリ> ...` が、`-C` の先の設定に project が無いとき（`projects` が空のプロダクトリポジトリ）に `Unknown project` で止まる問題を修正しました。コマンドを打った作業ツリーの設定で lock を取ります（PJR-4FZY）。
- 区分「Fixed」: 見張りが、整形で複数行になった `watch/events/` の event を 1 行ずつ読んで `invalid JSON` と警告する問題を修正しました。1 ファイルを 1 件として読みます（PJR-4FZY）。
- 区分「Fixed」: `specdojo-docs-lint changed` が commit の無いリポジトリで止まる問題を修正しました。index にあるファイルを追加として検査します（PJR-4FZY）。
- 区分「Changed」: 文書サイトから、使われなくなった `archive/` の旧文書へのリンクの解決を外しました（PJR-4FZY）。

URL-05 の `CHANGELOG.md` の古い URL（`specdojo/specdojo` の compare のリンク）は、0.14.0 までのタグが旧リポジトリに残るため、今のままで正しく、書き換えない。

### 5.5. 残課題

- 分ける候補の起票（オーケストレーター）: NAM-10（上の 9 件の分割）、SOL-06（カタログの `evidence_refs` の re-export の参照 65 件を処理の本体へ替え、hash を取り直す）、SPL-05、SPL-06。
- SPL-05 の直し方の案: `cli:src/register/events.ts` の `REGISTER_EVENTS_SCHEMA_MODELINE` は固定の 6 段上の `docs/specdojo/schemas/` を指し、`docs/specdojo/` を持たない `specdojo-specdojo` では切れる。event のファイルのパスから、`node_modules/specdojo/docs/specdojo/schemas/v1/register-events.schema.yaml`（ソースのリポジトリでは `docs/specdojo/schemas/...`）への相対パスを求め、`serializeRegisterEvents` に渡す。呼び出しは `register/core.ts`・`register/renumber.ts`・`register/create-commands.ts`・`register/event-merge.ts` の 4 か所。`npm link` の環境で実体のパスに解決しないよう、パスはリポジトリのルートからの決まった形で作る。既存の event は次に追記したときに 1 行目が書き直されるため、同期ブランチでまとめて書き直すかも決める。
- SPL-06 の調べた範囲: `cli:src/exec/repo-integration.ts` の `productMergeState` は、プロダクトのブランチが統合先の祖先なら merge を飛ばす。それでも空の merge が入ったので、ブランチに統合先に無い commit があったか、作った起点が統合先の祖先でなかったと見られる。`6b0cbb4`・`539264b` の親とプロダクトのブランチの起点を確かめてから直す。直し方の案は、merge の前に `merge-tree` の結果の tree が統合先の tree と同じなら merge しないこと。
- runner のコード（`src/git/git.ts`・`src/exec/watch-events.ts`・`src/exec/watch-scan.ts`）を変えたため、統合の後に dist を作り直して JSEY の smoke を流す。

### 5.6. 利用者の承認の後の反映（オーケストレーター、2026-12-09）

利用者は POL-05 で置く案を、NEW-09・SPL-04 で推奨の案を選んだ。各リポジトリの feature ブランチで直し、`develop` へ `--no-ff` で取り込んだ（push はしていない）。

- `specdojo-cli`（`feature/protected-config-cleanup`、取り込み `f14cd47`）: `lefthook.yml` の typecheck の glob から `scripts/**` を外した。vitest の記述ルールの配置の例を `tools/lint-mermaid.mjs`・`tests/tools/lint-mermaid.test.ts` にし、共通 setup が `SPECDOJO_REPO_` で始まる変数も外すことを書いた。`SECURITY.md`・`.github/ISSUE_TEMPLATE/`（bug_report・feature_request・config）・`.github/PULL_REQUEST_TEMPLATE.md` を置いた。
- `specdojo-vscode`（`feature/protected-config-cleanup`、取り込み `e60b814`）: `package.json` に `typecheck`・`lint:ts`・`test:unit` を足した（手元で 3 つとも通り、単体テストは 41 件）。同じ `SECURITY.md` と雛形を置いた。
- `specdojo-specdojo`（`feature/prj-0001/protected-config-cleanup`、取り込み `72816195`）: `.specdojo/exec-defaults.yaml` の cli の親の検証の `paths` から `scripts` を外し、`repo: vscode` の `typecheck`・`lint-ts`・`test-unit` を足した。schema の検査は通った。
- `SECURITY.md` の報告先は GitHub の private vulnerability reporting で、`specdojo-cli`・`specdojo-vscode` とも 2026-12-09 時点で無効（`enabled: false`）。有効にするのは利用者の作業。2026-12-09 に利用者が両方で有効にし、`gh api repos/specdojo/<repo>/private-vulnerability-reporting` が `{"enabled":true}` を返すことを確かめた。
- SPL-09 の直し（`feature/docs-site-project-repo-links`）も利用者の承認で `specdojo-cli` の `develop` へ取り込んだ（`741180d`）。文書サイトでの確かめは次の公開のとき。

## 6. 関連ドキュメント

- [[prj-0001:pjr-6mvw-pre-split-reaudit-fable|PJR-6MVW]]・[[prj-0001:pjr-bnma-pre-split-reaudit-sol|PJR-BNMA]]・[[prj-0001:pjr-r2r4-pre-split-audit|PJR-R2R4]]: 指摘の根拠。
- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]: SPL-01〜04 の出どころと作業 26。
- [[prj-0001:pjr-27z9-codex-bwrap-proc-mount|PJR-27Z9]]: NEW-11 で替えた bwrap の説明の根拠。
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: NAM-08・SPL-03・NEW-07 で直した文書。
