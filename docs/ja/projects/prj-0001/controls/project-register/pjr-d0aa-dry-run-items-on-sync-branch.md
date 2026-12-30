---
specdojo:
  id: prj-0001:pjr-d0aa-dry-run-items-on-sync-branch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T00:56:19Z"
  completed_at: "2026-12-30T01:39:10Z"
  conclusion: 同期が有効な project の --dry-run が専用ブランチの内容を読むようにし、起票したばかりの項目も --commit と同じ判定になる
---

# PJR-D0AA register の --dry-run が、専用ブランチにだけある項目を見つけられずに止まる

## 1. 概要

sync を有効にした project で、起票したばかりの項目を --from や --depends-on に指定して --dry-run を流すと「見つからない」と誤って止まる。--commit では正しく動く

## 2. 入力

- 2026-12-30 に prj-0001 で起きた。PJR-KD66 を起票した直後に、`register add --batch <file> --dry-run`（`from: [PJR-KD66]`）が `Derived-from item not found` で止まり、同じファイルを `--commit` で流すと通った
- `--commit` は登録簿の専用ブランチの作業ツリーで記帳し、`--dry-run` は今の作業ツリーの登録簿を読むためと見られる。判定は `cli:src/register/derivation.ts` の `configuredItemIds` にある
- 0.23.1 に入れる。`hotfix/0.23.1` へ統合する

## 3. 完了条件

- sync を有効にした project で、専用ブランチにだけある項目を `--from`・`--depends-on` に指定した `register add --dry-run`（1 件と `--batch` の両方）が、`--commit` と同じ判定で通る
- どこにも無い項目を指定したときは、今までどおり止まる
- `register update --dry-run`・`register close --dry-run` など、項目を探すほかの `--dry-run` に同じ食い違いが無いかを確かめ、あれば直してある。範囲と結果を報告に書いてある
- `--dry-run` は、ファイル・ブランチ・専用の作業ツリーのどれも変えない
- sync が無効の project の動きは変わらない
- 上を自動テストで確かめてある。全体の検査は親の検証で確かめる
- CHANGELOG は変えず、載せる文案を申し送りに書いてある

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                               |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 判定の食い違いを直し、自動テストを足す | DEV  | done | 共通の読み取りを同期ブランチへ向け、回帰テストを追加。製品ビルド成功。テスト実行は親 runner が担当 |
| 2   | ほかの `--dry-run` を確かめる          | DEV  | done | update・全状態遷移・renumber・topic 変更・triage にも同じ食い違いがあり、共通入口で修正            |

## 5. 対応結果

`cli:src/register/register.ts` の記帳系 dry-run の共通入口で、登録簿の専用ブランチから固定した commit のファイルをメモリへ読み、実行中だけ登録簿の読み取りへ渡すようにした。`--from` の項目 ID と `--depends-on` の依存グラフに加え、更新対象・現在の状態・作業表・イベント・参照の探索も同じ内容を使う。ファイルの配置と表示するパスは変えず、fetch・ブランチ更新・専用 worktree の作成や変更・ロック取得は行わない。

調査対象は `add`（単件・batch）、`update`（単件・batch・topic 変更）、`start`・`wait`・`review`・`close`・`reject`・`defer`・`reopen`、`renumber`、`triage`。いずれも記帳系の共通入口を通るため修正の対象とした。`scaffold` と `build --only register --dry-run` は作業ツリーの初期化・ビュー生成を確認する操作、専用ブランチの操作は Git の操作予定を確認するものなので、この読み取り切り替えの対象にしない。

`cli:tests/src/register/dry-run-sync.integration.test.ts` に、単件・batch の起票と commit の判定一致、存在しない参照・対象の拒否、更新・全状態遷移、依存循環、再採番・topic 変更・triage、リモート追跡 ref のみの場合、新しい ref の選択、未 commit 変更の保持、同期無効時の動作を追加した。dry-run 前後で、Git 管理情報・リモート・既存の専用 worktree・無視ファイル・空ディレクトリを含む一時環境の内容を比較する。製品ビルド・Prettier・カタログ検証は成功した。カタログ検証は対象外の参照先未存在・廃止文書について警告を出した。自動テストと全体の lint・型検査は指定された親検証で実行する。

初回の親検証で落ちた 1 件（イベントを足さずに個票だけを変えた場合に新しい ref を選ぶテスト）は、前提の誤りだった。作業の表の行は、状態が `done` でなくてもメモに理由があれば閉じられる。状態とあわせてメモも `-` に変え、close が止まることを確かめる形に直した。未 commit の変更を保持するテストも同じ書き換えにし、作業ツリーを読むと失敗するようにした。実装の動作は変えず、触ったファイルの import の並びと空行だけをそろえた。

### 読み取りの範囲と申し送り

手元とリモート追跡 ref のうち、もう片方を含む新しい方を読む。両方が分岐している場合は `register branch-push` による同期を案内して停止する。fetch はしないため、最後の fetch 後にリモートだけで増えた記帳は検査に含まない。専用ブランチの ref が無い場合と同期無効時は現在の作業ツリーを読む。この範囲を日英のコマンドリファレンスへ記載した。

リリースは 0.23.1、統合先は `hotfix/0.23.1` とする前提を後続 runner・オーケストレーターへ引き継ぐ。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: 同期が有効な project の register の `--dry-run` が、取り込み前の専用ブランチの個票・イベントを参照し、起票時の派生元・依存先の検査や更新・状態遷移で項目を誤って「見つからない」と判定しないようにした。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
