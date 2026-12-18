---
specdojo:
  id: prj-0001:pjr-yzev-distributed-files-drift
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T13:31:46Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-18T14:39:22Z"
  conclusion: specdojo update は、上げる先の版の before_update のお知らせを入れる前に評価し、当てはまれば手順と戻し方を示して止まる（register-sync-removal-0-19 に付けた）。init・config scaffold・update は配った写しを .specdojo/distributed-files.json に記録し、update と doctor が同じ版でも手を加えた写しを見分ける。更新の後に Next steps を示す。0.18.0 の update では防げないため、リリースノートで先に npx specdojo@0.19.0 update を流すよう書く。
---

# PJR-YZEV specdojo update を見直す（入れる前の移行の確かめ、配った写しの記録、更新の後の案内）

## 1. 概要

update が、移行のお知らせを入れる前に評価して止める、配った中身を記録して同じ版でも手を加えていない写しだけを更新する、更新の後にすべきことを示す。0.18.0 から 0.19.0 への上げ方を実際に確かめ、リリースノートの文案を作る。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18、このリポジトリの .agents/skills の 5 つのうち 4 つが雛形より古く、オンボーディングの skill に 0.19.0 で外した `register_sync` が残っていた。config scaffold は --force で全部を上書きするしかなく、自分で直した所も消える。
- 2026-12-18、indie の指摘で update を見直すことにした。調べた事実: update は CHANGELOG の表示・更新・配ったファイルの確かめ（stale と modified の区別、1 ファイルずつの選択）・移行のお知らせの表示をすでに持つ。お知らせは新しい版を入れた後に示す（0.18.0 も同じ）。同じ版では写しの由来が unknown になる。0.18.0 から 0.19.0 へは 0.18.0 の update が動くため、入れる前の確かめは 0.19.0 から先にしか効かない。

## 3. 完了条件

- `specdojo update` が、上げる先の版の移行のお知らせを、新しい版を入れる前に評価する。お知らせに「古い版のうちに済ませる移行」の印（例: `before_update: true`。名前と書式は決めて記録する）があり、利用リポジトリに当てはまるときは、入れずに止め、手順と戻し方を示す。`register-sync-removal-0-19` と `legacy-agent-settings-0-19` に、この印を付けるかを判断して付ける。
- `config scaffold`・`init`・`update` がファイルを配るときに、配った中身の記録（パスとハッシュなど。置き場と書式は決めて記録する）を残す。同じ版のままでも、`update` と `doctor` が、手を加えていない写しと手を加えた写しを見分ける。`doctor` は古い写しがあることを 1 行で知らせ、`update` は版を上げずに写しだけを確かめて更新できる（オプションの名前は決めて記録する）。記録が無い既存のリポジトリでの扱い（今の `unknown` の扱いを保つなど）を決める。
- 更新の後に、すべきこと（当てはまる移行のお知らせがあれば `notice apply` で todo を起票すること、オーケストレーターを再起動すること、配ったファイルの確かめの結果）をまとめて示す。
- 0.18.0 → 0.19.0 の上げ方を、0.18.0 の `update`（`--dry-run` を含む）で、`register_sync` が残る試しのリポジトリに対して実際に確かめ、何が示され、どこで止まるかを個票の対応結果に書く。その結果に基づく安全な上げ方の文案（リリースノートと CHANGELOG の冒頭に置くもの）を対応結果に書く。
- 単体テスト・結合テストを足し、`docs/ja/specdojo/references/command-reference.md` の `update`・`doctor` の説明と、関係するガイドを直す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 型検査・テスト・lint は親の検証で通す。保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                                                                                             | 担当   | 状態 | メモ                                                           |
| --- | ---------------------------------------------------------------------------------------------------------------- | ------ | ---- | -------------------------------------------------------------- |
| 1   | 印・記録・オプションの名前と書式を決める                                                                         | DEV    | done | 対応結果の「決めたこと」                                       |
| 2   | `update` が入れる前に `before_update` のお知らせを評価して止める。2 つのお知らせに付けるかを決める               | DEV    | done | `register-sync-removal-0-19` だけに付けた                      |
| 3   | `config scaffold`・`init`・`devcontainer scaffold`・`update` が配った写しを記録し、`update`・`doctor` が見分ける | DEV    | done | `.specdojo/distributed-files.json`                             |
| 4   | `update --files-only`・`--apply-unmodified` と、更新の後の `Next steps:`                                         | DEV    | done | -                                                              |
| 5   | 単体テスト・結合テストを足す                                                                                     | DEV    | done | 関係する unit・integration をサンドボックスの中で流して通った  |
| 6   | `command-reference`・クイックスタート・スキーマ版管理標準を直す                                                  | DEV    | done | `CHANGELOG.md` は変えていない                                  |
| 7   | 0.18.0 の `update`（`--dry-run` を含む）を `register_sync` が残る試しのリポジトリで実際に確かめる                | DEV    | done | オーケストレーターが試しのリポジトリで流した（対応結果に記録） |
| 8   | リリースノートと `CHANGELOG.md` の冒頭に置く文案を作る                                                           | DEV    | done | No.7 の結果で見直す                                            |
| 9   | 型検査・テスト・lint                                                                                             | runner | open | 親の検証で流す。executor は重ねて流さない                      |

## 5. 対応結果

### 5.1. 決めたこと

- 古い版のうちに済ませる移行の印は、お知らせの `before_update: true`（真偽値、省略時は付けない扱い）。`notice.schema.yaml` に足した。`update` は、上げる先の版でお知らせの版の範囲に入り（今の版では範囲の外）、設定の project に当てはまるとき、新しい版を入れずに終了コード 1 で止まる。手順・確かめ方と、別の手段で入れてしまったときの戻し方（例: `npm install --save-dev specdojo@^0.18.0`）を示す。`--dry-run` でも同じ所で止まる。起票済みでも、当てはまる間は止める。設定が検査で止まるときも、検査せずに読んだ設定で判定する。
- `register-sync-removal-0-19` には付けた（古いブランチの記帳の取り込みは `register_sync` を読める 0.18.x でしかできない）。`legacy-agent-settings-0-19` には付けない（設定を `exec-defaults.yaml` へ移す作業は 0.19.0 を入れた後でもでき、`doctor` が案内する）。`register-sync-removal-0-19` の手順 1 は、`update` が止まることに合わせて書き直した。
- 配った写しの記録は `.specdojo/distributed-files.json`（`version: 1`、`files` の各パスに `sha256` と `specdojo_version`）。リポジトリに commit する。`.specdojo/` の下なので、agent からは保護された設定として扱われる。
- 記録するのは、配ったファイルと、配る中身と同じ中身の既存のファイルだけ。`init`・`config scaffold --provider`・`--lefthook`・`--github-actions`・`devcontainer scaffold`・`update` が書く。中身が同じなら記録の版は変えない。
- `update` と `doctor` は記録を正とし、今の中身が記録のハッシュと同じなら `stale`（配ったまま）、違えば `modified`。記録が無いファイルは今の扱い（版を上げるときは前の版の原本と比べる。同じ版では `unknown`）を保つ。記録の無い既存のリポジトリは、次の `update` で、上げる先の版と同じ中身の写しを上げる先の版で、前の版の原本のままと分かった写しを前の版で記録する。
- 版を上げずに写しだけを確かめるオプションは `update --files-only`（npm に問い合わせない。`--to` とは併用不可）。手を加えていない写しを聞かずに更新するのは `--apply-unmodified`。手を加えた写しを聞かずに上書きするオプションは作らない。
- `doctor` は、入っている版の原本と違う写しがあれば `[!!] distributed files` の 1 行で、数と由来ごとの内訳と `update --files-only` を示す。無いファイル（利用者が消したものと見分けられない）は数えない。終了コードは変えない。
- `update` は終わりに `Next steps:` として、版を上げたときの再起動（オーケストレーターと `exec run`・`exec queue run`・routine）、当てはまるお知らせの `notice apply`、手で見直す設定、配ったファイルの確かめの結果、比べなかった配布物をまとめて示す。

### 5.2. 変えたファイル

- `cli:src/shared/distributed-files.ts`（新規）、`cli:src/update/distributed-status.ts`（新規）
- `cli:src/update/run.ts`・`command.ts`・`scaffold-drift.ts`・`generated-drift.ts`、`cli:src/commands/update.ts`
- `cli:src/notice/notice.ts`・`command.ts`、`cli:src/doctor/doctor.ts`
- `cli:src/shared/provider-scaffold.ts`・`lefthook-scaffold.ts`・`github-actions-scaffold.ts`、`cli:src/devcontainer/scaffold.ts`
- `cli:docs/specdojo/schemas/v1/notice.schema.yaml`、`cli:templates/notices/register-sync-removal-0-19.yaml`
- `cli:docs/ja/specdojo/references/command-reference.md`（`update` の手順・オプション、「入れる前の移行の確かめ」「配った写しの記録」、`doctor`、notice）、`cli:docs/ja/specdojo/guides/quick-start-guide.md`、`cli:docs/ja/specdojo/standards/schema-versioning-standard.md`
- テスト: `cli:tests/src/shared/distributed-files.test.ts`（新規）、`cli:tests/src/update/run.test.ts`、`cli:tests/src/notice/notice.test.ts`、`cli:tests/src/notice/notice.integration.test.ts`、`cli:tests/src/doctor/doctor.test.ts`、`cli:tests/src/shared/provider-scaffold.test.ts`、`cli:tests/src/devcontainer/scaffold.test.ts`（記録の書き込みを数えないように直した）

### 5.3. 0.18.0 から 0.19.0 への上げ方の確かめ

実際の確かめは済んでいない（作業内容の No.7）。executor のサンドボックスでは、0.19.0 の候補の tarball を作る `tsc`・`npm`・`cp` が承認待ちで止まった。

_ASSUMPTION_: 次は、このリポジトリの `node_modules/specdojo`（公開済みの 0.18.0。CHANGELOG の先頭が 0.18.0、お知らせは `records-migration-0-15` だけ）の `dist/update`・`dist/notice` を読んで出した見込みで、流した結果ではない。

- 0.18.0 の `update` は、上げる先の版の CHANGELOG を示し、`--dry-run` では `npm install --save-dev specdojo@^0.19.0` を示す。`--dry-run` を外すと、何も確かめずに 0.19.0 を入れる。
- 0.18.0 は `register_sync` と `sync` の両方を読める。お知らせは入れた後に、上げる先の版の定義（0.19.0 の schema で検査、`before_update` は 0.18.0 は見ない）と 0.18.0 の設定の読み込みで評価する。このため `register-sync-removal-0-19` は「Migration notices that apply to your projects」として、入れた後に出るだけで止まらない。
- 入れた後の 0.19.0 は設定を読めず止まる。`notice apply` も設定を読めないので起票できない（`doctor` と `notice list` は示す）。移す手順は 0.18.x が要るため、`npm install -D specdojo@0.18.0` で戻すことになる。
- 0.19.0 の `update` を npx で呼ぶと（`npx specdojo@0.19.0 update --dry-run`）、入っている版を 0.18.0、上げる先を 0.19.0 として、入れる前に `register-sync-removal-0-19` を示して止まる見込み。`update` の入口は設定を検査せずに `.specdojo/` を探すだけで、お知らせの判定は検査せずに読んだ設定を使うため。結合テストで、0.19.0 の定義と `register_sync` の残る設定に対して `0.18.0 → 0.19.0` で手順が出て、`0.19.0 → 0.19.1`・移し終えた設定・`exec-agent.yaml` だけでは出ないことを確かめた。

人が流す確かめの手順（結果をこの節へ書き足す）:

1. このワークツリーの `cli` から 0.19.0 の候補の tarball を作る（`package.json` の版を 0.19.0 にした写しで `npm pack`）。
2. 空のリポジトリで `npm install -D specdojo@0.18.0` を入れ、`.specdojo/specdojo.config.json` の project に `"register_sync": { "enabled": true }` を書き、`npx specdojo config scaffold --provider claude` を流す。skill を 1 つ手で直す。
3. `npx specdojo update --to <tarball> --dry-run` と、`--dry-run` を外した `--no-interactive` を流し、出力・終了コード・入った版を書く。
4. 0.18.0 に戻し、`npx --package <tarball> specdojo update --to <tarball> --dry-run`（0.19.0 の `update`）で、入れる前に止まり、手順と戻し方が出ることを確かめる。`register_sync` を `sync` に書き換えた後は先へ進むことも確かめる。
5. 進んだ後に `npx specdojo doctor` を流し、`distributed files` の行と、`.specdojo/distributed-files.json` ができたことを確かめる。

### 5.4. リリースノートの文案（0.19.0、冒頭に置く）

0.18.x から 0.19.0 へ上げる前に、次を確かめてください。

- 0.19.0 で設定の `register_sync` を外しました。残っていると、0.19.0 は設定の読み込みで止まり、移行のお知らせを todo として起票することもできません。古い専用ブランチの記帳の取り込みは 0.18.x でしかできません。
- 0.18.0 の `npx specdojo update` は、0.19.0 の移行のお知らせを新しい版を入れた後に示すため、この確かめをしません。先に `npx specdojo@0.19.0 update --dry-run` を流してください。0.19.0 の `update` は、入れる前に確かめ、当てはまれば手順を示して何も入れずに止まります。
- 止まったら、0.18.x のまま登録簿運用ガイドの「専用ブランチを `register_sync` から `sync` へ移し替える」を終え、設定を `sync` に書き換えてから `npx specdojo@0.19.0 update` で上げます。既に 0.19.0 を入れて止まったときは、`npm install -D specdojo@0.18.0` で戻してから同じ手順を流します。
- `.specdojo/exec-agent.yaml` が残っているときは、上げた後に `npx specdojo doctor` の `agent settings` の行に従って `.specdojo/exec-defaults.yaml` へ移します。
- 上げた後は、`update` の終わりの `Next steps:` に従い、オーケストレーターと動いている `exec run`・`exec queue run`・routine を再起動し、当てはまるお知らせを `npx specdojo notice apply` で起票します。配った skill や agent 定義が古いままのときは、`npx specdojo update --files-only` で 1 ファイルずつ確かめられます。

この文案は 5.3 の見込みに基づく。No.7 の確かめで見込みと違えば直す。

### 5.5. CHANGELOG に書く事項

`[Unreleased]` の「追加」:

- `specdojo update` が、上げる先の版の移行のお知らせのうち古い版のうちに済ませるもの（`before_update: true`）を、新しい版を入れる前に評価するようになりました。設定の project に当てはまるときは、手順と戻し方を示し、何も入れずに止まります。`register-sync-removal-0-19` に付けました。
- `init`・`config scaffold`・`devcontainer scaffold`・`update` が、配ったファイルのハッシュと版を `.specdojo/distributed-files.json` に記録するようになりました。`update` と `doctor` は、同じ版のままでも、配ったまま手を加えていない写しと手を加えた写しを見分けます。記録はリポジトリに commit してください。
- `specdojo update --files-only` で、版を上げずに配ったファイルだけを確かめられます。`--apply-unmodified` を付けると、手を加えていない写しは聞かずに更新します。
- `specdojo doctor` が、入っている版の原本と違う写しがあると `[!!] distributed files` の 1 行で知らせます。
- `specdojo update` の終わりに、再起動・お知らせの起票・配ったファイルの確かめの結果など、更新の後にすべきことを `Next steps:` としてまとめて示します。
- 移行のお知らせの schema に `before_update` を足しました。

`[Unreleased]` の「変更」:

- `specdojo update` の配ったファイルの確かめで、手を加えていない写しを「unchanged since it was distributed」と示すようにしました（記録が無いときは前の版の原本と比べる、今までの見分け方を保ちます）。

### 5.6. 残課題

- No.7 の実際の確かめと、その結果での 5.3・5.4 の見直し。
- `init` の対話で配る `.markdownlintignore` などの markdownlint の設定と、`.vscode/extensions.json` は記録しない（`update` も比べていない）。

オーケストレーターが流した確かめ（2026-12-18 夜、`tmp/orchestrator/yzev-trial/trial.sh`）:

- 0.19.0 の候補: cli の feature/prj-0001/update-review を取り出し、版を 0.19.0 にした写しで `npm pack` した tarball。
- 試しのリポジトリ: `specdojo@0.18.0` を入れ、project に `"register_sync": { "enabled": true }` を書き、`config scaffold --provider claude` の後に skill を 1 つ手で直した。
- 0.18.0 の `update --to <tarball> --dry-run`: 終了コード 0。移行のお知らせ `register-sync-removal-0-19` が当てはまると示すが、入れることを止めない。
- 0.18.0 の `update --to <tarball> --no-interactive`: 0.19.0 が入り、終了コード 0。その後の `config show` と `doctor` は、`register_sync` が外されたという設定の誤りで止まる（`doctor` はお知らせを `[!!] notice` で示す）。予測どおり、0.18.0 の `update` では防げない。
- 0.18.0 に戻し、0.19.0 の `update --dry-run`（`npx --package <tarball>`）: 入れる前に「0.18.0 のうちに済ませる移行」として手順 7 つと確かめ方を示し、「Stopped before installing 0.19.0」と戻し方（`npm install --save-dev specdojo@^0.18.0`）を出して終了コード 1。`--no-interactive` でも同じく止まり、0.18.0 のまま。
- 設定の `register_sync` を `sync` に書き換えた後の 0.19.0 の `update`: 入れて終了コード 0。`.specdojo/distributed-files.json` を作り、最後に `Next steps:`（オーケストレーターなどの再起動、配った写し 3 件の内訳）を示した。
- `doctor`: `[!!] distributed files` の 1 行で、写しの内訳（配ったままの 2・手で直した 0・由来の分からない 1）と、`update --files-only --apply-unmodified` を示した。記録した写しを同じ版のまま手で直すと、`doctor` は「edited locally」に数え、`update --files-only` も「edited locally」と示した。
- 限り: 記録を始める前（0.18.0 のうち）に手で直した写しは、`update` の表示では前の版の原本と比べて「edited locally」だが、`doctor` は記録が無いため「of unknown origin」と示す。記録は 0.19.0 から始まるため、次の版からはそろう。
- 安全な上げ方の文案（5.4）は、この結果と合う。0.18.x の `npx specdojo update` を使わず、先に `npx specdojo@0.19.0 update --dry-run` を流す、と書いたままでよい。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]（`update`・`doctor`・移行のお知らせ）
- [[specdojo:quick-start-guide|クイックスタート]]
- [[specdojo:schema-versioning-standard|スキーマ版管理標準]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]（`register_sync` から `sync` への移し替え）
