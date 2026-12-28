---
specdojo:
  id: prj-0001:pjr-q576-wait-checks-transient-and-cancelled
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T17:36:22Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T18:38:17Z"
  conclusion: CI の検査を待つコマンドが、一時的な通信の失敗では待ち続け、新しい成功に置き換えられた取り消しを失敗に数えないようにした。0.23.0 に入る。
  derived_from:
    - PJR-KCT1
---

# PJR-Q576 CI の検査を待つコマンドが、1 回の通信の失敗や取り消された古い実行で失敗しないようにする

## 1. 概要

PJR-KCT1 の指摘 1・2。wait-checks と guarded-push --wait-checks が、gh の 1 回の失敗で終わり、同じ commit の cancelled を失敗に数える

## 2. 入力

- 対象は `cli:src/git/github-checks.ts` の `gh`・待機のループ・`PASSED` と、`actions/runs?head_sha=` の取得
- 再現の筋道と直し方の案は PJR-KCT1 の指摘 1・2
- GitHub の実行機が割り当てられずに失敗した例もある（2026-12-28、"The job was not acquired by Runner"）。これは本物の失敗として扱い、今のまま止める

## 3. 完了条件

- 要求の一時的な失敗は、連続の回数の上限まで続けて待つ。認証・`gh` が無い・引数の誤りは、今までどおりすぐ止まる
- 同じ workflow の新しい実行が通っているときは、古い `cancelled` を失敗に数えない。新しい実行が無い `cancelled` は、失敗のままにする
- ほかのブランチで起きた同じ commit の実行の扱いを決め、理由とともに書いてある。失敗を見落とす側に倒さない
- 上の場合分けのテストがある。実際の GitHub へは問い合わせない
- `gh` の認証は起動する側の環境で行い、`.env` は読まないことを、リファレンス（日英）に書き、翻訳元のハッシュを更新してある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                       |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 待機と判定を直し、テストを書く | DEV  | done | 要求の連続失敗の上限と取り消しの置き換え条件を実装し、通信を mock した回帰テストを追加した |
| 2   | リファレンスを日英で直す       | DEV  | done | 再試行・取り消し・別ブランチ・認証環境を記載し、英訳の翻訳元ハッシュを更新した             |

## 5. 対応結果

- `cli:src/git/github-checks.ts`：要求の失敗と単一要求の時間切れを取得間隔で再試行し、連続 3 周回の失敗で停止する。一覧を取得できた周回で連続回数を戻し、再試行後の完了一覧は改めて連続 2 回の一致を求める。未認証・`gh` なし・引数の誤り・応答形式の異常は即時に止まる。全体の時間切れと既知の検査失敗の終了コードは維持した。
- 同じ workflow ID・同じブランチの最新 run が、より大きい run number で `success` のときだけ、古い `cancelled` とその check suite の `cancelled` check run を失敗から除外する。別ブランチの同じ SHA の実行も取得対象に残し、ブランチ間では置き換えない。指定 SHA の失敗を見落とさないためである。識別情報が足りない取り消しや Runner の割り当て失敗を含む `failure` は失敗として残す。
- `cli:tests/src/git/github-checks.test.ts`：単一要求の失敗からの復帰・連続失敗の上限とリセット・途中ページの失敗・認証と引数の即時停止・取り消しの置き換え条件・対応する check run・実際の失敗の維持を追加した。`gh` と時刻を mock し、実際の GitHub への問い合わせは行わない。全件テストと lint は親 runner の検証に委ねる。
- 日英の `command-reference-orchestrator.md` に、再試行と判定の条件、起動する側で認証を設定して `.env` を読まないことを記載し、翻訳元ハッシュを更新した。関連する連携仕様の正本 `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml` も再試行と取り消しの契約に合わせた。
- CHANGELOG に書く事項：`wait-checks` と `guarded-push --wait-checks` が一時的な通信失敗を再試行し、同じ workflow・ブランチの新しい成功実行に置き換えられた古い取り消しで失敗しなくなった。認証エラー・単独の取り消し・実際の検査失敗は引き続き停止する。
- 検証：変更ファイルの Prettier、連携仕様のスキーマ検証、文書の active-content 検査、差分の空白検査が通った。カタログ検証は終了コード 0。設定にあるプロダクトの参照先がこの worktree の配置と異なるため、`based_on` の文書を見つけられない警告が出た。リポジトリ設定は変更していない。
- 残課題：なし。result の記入と全件テスト・lint は後段の reporter・runner が行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-kct1-v0230-audit-exec-and-git|PJR-KCT1 実装監査]]（指摘 1・2）
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]（日英）
- [[ifx-cmd-github-cli|GitHub CLI（gh）による共有状態の確認・更新のコマンド連携仕様]]
