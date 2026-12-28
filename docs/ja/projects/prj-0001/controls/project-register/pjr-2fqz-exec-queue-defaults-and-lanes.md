---
specdojo:
  id: prj-0001:pjr-2fqz-exec-queue-defaults-and-lanes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:35:58Z"
  due_on: null
  completed_at: "2026-12-28T05:56:42Z"
  conclusion: exec queue で、列ごとに agent と統合先の既定値を決め、複数の列を上限付きで並べて流せるようにした。実行中の段の追加と、待ちの段の削除もできる。
  commit_type: feat
  commit_scope: exec
---

# PJR-2FQZ exec queue で、agent と統合先を 1 か所で決め、列を並べて流せるようにする

## 1. 概要

順に流すスクリプトを書かずに、予約の列だけで複数の項目を流せるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: 項目を順に流し、executor・代わりの agent・reporter・統合先のブランチを毎回付けるスクリプトを使っている。列を 2〜3 本並べるために、同じスクリプトを別々に起動している
- `exec run --register` に複数の ID を渡し、`--parallel` を付ける方法もある。それで足りる場合は、足りない分だけを直す
- 列の環境変数が検証へ伝わる不具合は、PJR-CBX6 で直した

## 3. 完了条件

- 今ある `exec queue` と `exec run --parallel` でできることと、足りないことを比べてある。
- 列に、executor・代わりの agent・reporter・統合先のブランチの既定を 1 回で指定でき、段ごとに変えられる。
- 1 つの予約の中で、列を並べて流せる。並べる数の上限があり、今ある slot と provider の上限に従う。
- 流している間に、段を足す・まだ始まっていない段を外すことができる。
- 1 つの段の失敗が、ほかの列を止めるかを選べる。止まった後の再開は、今までどおり同じコマンドでできる。
- 今までの予約のファイルが、そのまま動く。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

- `exec run --resume` が、止まった run に記録された統合先（`pipeline-state.json` の `integration_branches`）を既定で使う。違う統合先を渡したときは、始める前に両方の名前を示して止まる（2026-12-28 に PJR-VZNZ の再開で、違う統合先を渡しても始まった）

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                     |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | PJR-1565・PJR-CBX6 と既存実装を確認し、下表で比較。使い捨てリポジトリで実行エンジンを確認                |
| 2   | 直してテストを足す                     | DEV  | done | 列の既定値・並列実行・追加削除・失敗方針、再開時の統合先の早期照合を実装。日英リファレンスとヘルプを更新 |
| 3   | 対応結果にまとめる                     | DEV  | done | 実施内容、確認結果と CHANGELOG の文案を記録。全件テストと lint は親 runner が実行                        |

## 5. 対応結果

### 5.1. 既存機能との比較と決定

| 機能                                   | 既にできること                                                                 | 足りなかったこと・今回の扱い                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `exec run --register A B --parallel n` | 一つの run の項目を並列化し、provider の上限と状態遷移のロックを共有する       | grade・build を混ぜた予約、実行中の段の追加削除、列ごとの agent・統合先の設定は扱わない。既存機能を再利用する |
| 従来の `exec queue`                    | 許可されたコマンドを順に流し、失敗時の停止継続、再開、停止依頼と取り消しを扱う | 一つの予約は一列だけで、agent・統合先は段ごとに繰り返す必要があった。ここへ列と既定値を追加した               |

コマンド名は既存の `exec queue add/run/status/cancel` を維持し、`--lane`・`--parallel`・`--on-lane-failure` と `append/remove` を追加した。別の runner や順次実行スクリプトを作らず、段の許可リストと run の共有資源の制御をそのまま使うため。

### 5.2. 実施内容

- `cli:src/exec/queue.ts`: version 1 の予約へ省略可能な列・並列上限・列をまたぐ失敗方針を追加。同じ列の順序を保ち、列の数は 1〜32 と project の run slot の上限で制限する。旧形式は一列・直列として読み込む。
- `cli:src/exec/queue-command.ts`: `--lane` で選んだ列の executor・reporter・代替 agent・利用上限時の方針・リポジトリごとの統合先を一度で指定できる。`exec run` の段の明示指定が優先し、予約時に argv へ保存する。`append` は省略した既定値を引き継ぐ。grade・schedule の `exec resume`・build に不適合な既定値は渡さない。
- 再開後の見直しで `cli:src/exec/queue.ts` の 3 点を直した。`exec run` が受け付けない組み合わせを作らないよう、統合先の既定値は register の段だけに渡し、`--by` を書いた段には executor の既定値を渡さない。統合先の既定値を持つ register の段には、`--in-place` が無ければ `--worktree` を補う（in-place が既定の project でも動く）。空いている列へ実行中に足した段は、並列数に余りがあれば、ほかの列の段の終わりを待たずに始める。
- 並列の register の段は worktree と主 run／`--join` run を使い、既存の run slot・provider・親検証・状態遷移の制御を通す。schedule と build は既存の排他ロックに従う。子プロセスが終了してから同じ列の次の段へ進む。
- `append` と `remove` は実行中も使え、段の開始・終了と短い編集ロックを共有する。削除対象は `pending` の段だけで、`removed` として残し、段番号を詰めない。完了済みの予約は変更を拒否する。
- `--on-lane-failure continue` は失敗した列の後続だけを止め、`stop` はすべての列の着手を止めて実行中の段の終了を待つ。再開は同じ `exec queue run` で行い、成功した段は繰り返さない。停止依頼はすべての実行中の列が抜けるまで開いたままにする。
- `cli:src/exec/run/register-resume.ts`: `integration_branches` の再利用と変更拒否は既存の `resumeIntegrationBranches` に実装済みだった。照合を登録簿の取り込みより前へ移し、違う統合先を指定したときは記録と指定の両方の名前を示して、同期や agent の起動前に拒否する。
- 親の検証の失敗を受けて、次の 4 点を直した。
  - `cli:src/exec/queue-command.ts` の使われていない `QueueOnFailure` の import を消した。
  - `cli:src/exec/run/register-command.ts` の事前検査は、再開では `--integration-branch` の形式だけを見る。記録との照合を先に行い、宣言済みのリポジトリとローカルブランチの存在はその直後に `register-resume.ts` で確かめる。`cli:src/exec/run/register-mode.ts` の `--resume --dry-run` でも同じ照合を行い、再開できない理由として示す。
  - 段の表示の列名は、列が 2 つ以上の予約だけに出す。`tests/fixtures/exec-records-locale/screen.snap` は変えていない。日英のリファレンスの該当する文も合わせた。
  - `cli:tests/src/shared/command-shape.snapshot.json` に、`exec queue add` の追加オプションと `append`・`remove` を足した。既存の項目は変えていない。
- 日英のコマンドリファレンス、CLI ヘルプと exec の操作設計を更新し、英語版の翻訳元ハッシュを更新した。`CHANGELOG.md`、保護された設定、文書の `status`、登録簿の状態と result は編集していない。

### 5.3. 確認結果

- `npm run build` が成功した。
- 使い捨ての Git リポジトリで実行エンジンを動かし、実際の Node 子プロセス 5 個を含む 18 項目の確認が成功した。2 列の同時実行、同じ列の順序、実行中の並行した追加と未着手段の削除、実行中段の削除拒否、既定値の引き継ぎ、完了後の追加拒否、失敗時の全列停止／他列継続と再開、旧形式の継続、停止依頼、取り消しを確認した。最大同時実行数は 2、project 上限を 1 にした場合と provider 上限を 1 にした場合はそれぞれ 1 だった。既存の主 run と join slot の取得と上限超過拒否、統合先の既定値と変更拒否も確認した。実 agent、commit、push は行っていない。
- `cli:tests/src/exec/queue-lanes.test.ts` に既定値と上書き、並列上限、順序、失敗方針と再開、追加削除の競合、停止依頼の維持、provider slot の共有、旧形式と不正レコードの確認を追加した。
- `cli:tests/src/exec/queue-command.integration.test.ts` に実子プロセスへ渡す argv、worktree／join、project の上限、実行中の追加削除とヘルプを確認するテストを追加した。`cli:tests/src/exec/register-resume-from-integration-repos.integration.test.ts` には、異なる統合先の早期拒否と、指定省略で記録した統合先を使う再開の確認を追加した。
- 上の使い捨てリポジトリの確認は、再開後の 3 点の直しより前に行った。直した後は `npm run build` の成功だけを確かめた。再開後の環境では `node` の直接実行に承認が要り、使い捨てリポジトリでの再確認はしていない。3 点は `queue-lanes.test.ts` に足した 2 件のテストで、親 runner の `npm run test:unit` が確かめる。
- 親の検証の失敗を直した後は、`npm run build` の成功を確かめた。関わるテストファイルだけの実行は、`vitest` の起動に承認が要るため、executor ではできていない。スナップショットは、親の検証ログに出た差分（追加だけ）を手で反映した。直しの結果は、親 runner の `test:unit`・`test:integration`・`lint:ts` で確かめる。
- 列名の表示の有無のテストを `queue-lanes.test.ts` に、違う統合先の `--dry-run` の確認を `register-resume-from-integration-repos.integration.test.ts` に足した。
- 実 agent を起動する CLI 経路は executor 環境の実行ガードで拒否されるため、sandbox では実施していない。実プロセスの確認は実行エンジンと無害な Node 子プロセスで行った。全件テスト・lint・型検査は親 runner の検証に委ねる。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: `exec queue` で列ごとの agent・代替 agent・統合先の既定値を指定し、一つの予約内で複数列を上限付きで並列実行できるようにしました。実行中の段の追加・未着手段の削除と、失敗時に他列を続けるかの選択に対応し、従来の予約と再開方法を維持しました。
- 区分: Fixed
- 文案: `exec run --register --resume` で記録と異なる統合先が指定された場合、登録簿の取り込みや worktree の同期より前に、双方の名前を示して拒否するようにしました。

## 6. 関連ドキュメント

- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- [[prj-0001:pjr-1565-orchestration-queue|PJR-1565 予約の実装と方式の比較]]
- [[prj-0001:pjr-cbx6-queue-env-leaks-into-validation|PJR-CBX6 列の環境変数と親の検証の分離]]
