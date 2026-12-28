---
specdojo:
  id: prj-0001:pjr-3cqy-guarded-push-wait-checks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:35:10Z"
  due_on: null
  block_reason: "resumed executor did not account for every plan target: docs/ja/projects/prj-0001/controls/project-register/pjr-3cqy-guarded-push-wait-checks.md, cli:docs/en/specdojo/references/command-reference-orch…"
  commit_type: feat
  commit_scope: git
---

# PJR-3CQY guarded-push で送った後に、GitHub の検査の終わりを待ち、失敗を抜き出せるようにする

## 1. 概要

送信の後の検査の待ちと、失敗の箇所の抜き出しを、コマンドで行えるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: `gh run list` を繰り返すスクリプトと、ログの抜き出しを手で書いている。0.22.1 の送信では、Windows の検査だけが失敗した

## 3. 完了条件

- 送った commit の検査が全部終わるまで待ち、結果の一覧を示す（案: `guarded-push --wait-checks`。送った後に待つだけのコマンドも要るかを決める）。
- 失敗があれば、検査・段の名前と、失敗した箇所のログの要点を示し、0 でない終了コードで終わる。ほかの検査が動いていても、失敗をすぐに知らせるかを決めてある。
- 検査がまだ始まっていない・1 つも無い・`gh` が無い・ログインしていない・時間切れを区別し、それぞれ次の行動を示す。送信が成功したことと、検査の結果を混ぜない。
- 待っている間、送信のためのロックを持ち続けない。
- ログに含まれる認証情報を表示しない。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

- 2026-12-28 の実物の確認で、`gh` 2.46.0（Debian の配布版）に `gh api --slurp` が無く、`wait-checks` が最初の問い合わせで失敗した。`--slurp` を使わず、`page` の指定を 1 ページずつ進めるなど、2.46.0 でも動く読み方に直す。`total_count` で取りこぼしを見つける今の検査は残す
- `gh` が知らない引数で失敗したときは、通信の失敗と区別し、`gh` の版が古いことを示す。子プロセスの stderr の全文は、今までどおり出さない
- 模擬の `gh` のテストは、知らない引数（`--slurp` を含む）を実物と同じように拒み、2 ページ以上の一覧を読む場合を含める
- 必要な `gh` の版と、使う引数を、コマンドリファレンス（日本語・英語）と連携仕様 `ifx-cmd-github-cli` に合わせて直す
- 実物の GitHub での読み取りの確認は、オーケストレーターが行う

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                     |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 入力に別項目の参照は無い。旧実装が push の終了で戻り、検査を待たないことを確認した                       |
| 2   | 直してテストを足す                     | DEV  | done | 待機・失敗抽出・秘密値の伏せ字化・ロック解放を実装し、単体・統合テストを追加。全件実行は親 runner が行う |
| 3   | 対応結果にまとめる                     | DEV  | done | 判断、変更ファイル、使い捨てリポジトリでの確認結果、公開時の文案を下記に記録した                         |
| 4   | 実 GitHub で送信後の検査を確認する     | DEV  | open | executor は共有認証と push を使えない。認証済みの人またはオーケストレーターによる確認を申し送る          |

## 5. 対応結果

### 実装と判断

`guarded-push --wait-checks` と、再送せず待機だけを再開する `wait-checks --project <id> --commit <sha>` を追加した。待機の時間切れ・認証の復旧時に再送せず待機を再開できるよう、待機専用の入口を分けた。`--repo` と `--remote` は送信時と同じ対象を指定する。

送った SHA と実際の push URL から監視先を固定し、push の成功を表示して送信ロックを解放した後、全 Actions run・check run・context ごとの最新 commit status を待つ。失敗は直ちに表示し、残りの検査も終了まで待つ。全件完了した同じ一覧を連続 2 回取得して結果を確定する。将来追加される検査は予測できないため、遅い外部検査には待機だけを再実行する。

失敗した Actions run のジョブ・段の名前と失敗ログの末尾を抽出し、外部検査の要約も表示する。認証情報の既知形式・認証値の代入・Actions の `add-mask` 値は、ログを切り詰める前に伏せ字にする。子プロセスの stderr と認証状態の生出力は表示しない。

検査なし・未開始・`gh` 不在・未認証・時間切れを別の診断と終了コードにし、復旧後は同じ SHA の `wait-checks` を案内する。待機失敗は送信成功を取り消さず、push 失敗時は待機しない。

### 変更ファイル

- `cli:src/git/github-checks.ts`: ページ取得、検査の待機と分類、失敗の要約・ログの秘匿処理。
- `cli:src/git/guarded-push.ts`: push の完了とロック解放後の待機、待機専用の実行処理。
- `cli:src/commands/guarded-push.ts`・`cli:src/commands/cli-program.ts`・`cli:src/shared/command-stability.ts`: オプション・ヘルプ・入口・experimental の区分。
- `cli:tests/src/git/github-checks.test.ts`・`cli:tests/src/git/guarded-push.test.ts`・`cli:tests/src/git/guarded-push.integration.test.ts`・`cli:tests/src/commands/agent-role-guard.test.ts`: 上記の場合分け、遅延登録、ページ取得、ロック解放、送信失敗、SHA 固定、秘密値の伏せ字化、agent の入口制限。
- `cli:tests/src/shared/command-shape.snapshot.json`: 追加した CLI の形。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: `gh` を起動しない旧契約を、読み取り専用の実装に合わせて更新。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`・`cli:docs/en/specdojo/references/command-reference-orchestrator.md`・`cli:docs/ja/specdojo/references/command-reference.md`・`cli:docs/en/specdojo/references/command-reference.md`: 利用例・引数・終了コード・一覧と英訳元のハッシュ。

### 検証と申し送り

2026-12-28、ローカルに使い捨ての Git リポジトリを 7 個作り、模擬 `gh` 実行ファイルを子プロセスとして起動して待機処理を確認した。遅延登録から成功は 0、Windows の Compile 段の失敗は 1、検査・有効 workflow なしは 3、未開始は 6、時間切れは 2、未認証は 5、`gh` 不在は 4 で終了した。失敗時のジョブ・段名・ログの表示と認証値の伏せ字化を確かめ、各リポジトリの ref が変わらないことも確認した。ネットワークへの接続と push は行っていない。

変更ファイルの Prettier、外部コマンド契約の schema、文書の active-content・秘密値の検査、英訳元のハッシュ照合、差分の空白検査は成功した。`catalog validate --project prj-0001` は終了コード 0 だった。今回変更していない製品文書の参照先を見つけられない警告と、既存 sample の未宣言警告が残る。

実 GitHub での送信後の待機と、Windows の実際の失敗ログの取得は、共有認証と送信の承認を要するため executor では実行していない。認証済みの人または対話型オーケストレーターが、使い捨ての GitHub リポジトリで承認した SHA を送信し、成功・失敗・待機専用の再実行を確認する。全件テスト・lint・型検査は親 runner の検証へ委ねる。

再開時に、子プロセスのエラーに `code` が存在することを確認してから参照するよう修正し、テストの出力取得に引数の型を明記した。lint エラーとなった null 判定 2 箇所を厳密比較へ変更した。既存の警告は変更していない。英語版リファレンス 2 文書の `translated_from.source_hash` を日本語版の全文から再計算し、日付を 2026-12-28 として照合した。再開時の pipeline 指示に従い、`npm run typecheck`・`npm run lint:ts` と対象テストを含む全件テストは親 runner で再検証する。

### CHANGELOG に書く事項

- 区分: Added（0.23.0）。
- 文案: `guarded-push --wait-checks` と `wait-checks` を追加。送った commit の GitHub の検査が終わるまで待ち、失敗したジョブ・段と秘密値を伏せたログの要点を表示できるようにした。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[ifx-cmd-github-cli|GitHub CLI（gh）による共有状態の確認・更新のコマンド連携仕様]]
