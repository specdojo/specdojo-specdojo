---
specdojo:
  id: prj-0001:pjr-ceg0-fix-exec-work-loss
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:18:03Z"
  due_on: "2026-12-31"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/v0.20.0-i18n: docs/en/specdojo/references/command-reference-setup.…"
  derived_from:
    - PJR-EWG0
---

# PJR-CEG0 実行中の作業が別のブランチへ入る、黙って消える不具合を直す

## 1. 概要

監査で見つかった、統合先の取り違え・作業の消失・誤った停止・古い git での失敗を直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-EWG0 である。

- No 1: プロダクトリポジトリの統合先を run の開始時に決めて記録し、途中や再開までの間に主 checkout のブランチが変わっても、記録した統合先へ統合する。記録が無い前の版の run は、今までどおり動く。
- No 2: 人のタスクの worktree を片付ける前に、対象外で編集された commit していないファイルがあれば、消さずに止めて一覧を示す。
- No 3: 失敗で残した worktree とブランチに commit していない変更や統合していない commit があるとき、通常の再実行が黙って捨てない。止めて直し方を示すか、別名のブランチと差分のファイルに退避して場所を示す。
- No 16: 個票の表のとおり、捨てる前に退避するか止める。
- No 5: agent の前後で比べる git の設定を、agent が変えてはならないものに絞る。利用者や別の run による追跡ブランチの作成や `remote add` では止まらない。agent が hook・別名・利用者名・URL の書き換えなど危険な設定を変えたときは、今までどおり止まる。
- No 8: repos を持つ project で、要る版より古い git を使うと、run の開始前と `doctor` で、要る版と今の版を示して止まる。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                                 |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 6 件の指摘を再現するテストを足し、失敗を確かめる | DEV  | done | 直す前は 36 件中 14 件が失敗し、6 件とも指摘どおりに再現した         |
| 2   | 統合先の記録・退避・停止・設定の比較・版の検査   | DEV  | done | No 1・2・3・5・8・16。直した後は再現テストがすべて通る               |
| 3   | 画面の文を日本語と英語の表に足す                 | DEV  | done | `src/exec/messages/ja.ts` と `src/exec/messages/en.ts` に 4 件ずつ   |
| 4   | 日本語と英語の文書を合わせる                     | DEV  | done | ガイド 3 件とリファレンス 3 件の対。`translated_from` を更新した     |
| 5   | 整形と関係するテストを流す                       | DEV  | done | 型検査・eslint・文書の lint は親の検証に任せる（対応結果の申し送り） |

## 5. 対応結果

6 件とも一時リポジトリで再現し、すべて直した。直さずに残した指摘は無い。

### 5.1. 直した内容

| 監査の No | 直した後の動き                                                                                                                                                                                                                                                                                                        |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1         | プロダクトの統合先を run の開始時にブランチの記録（git の共通ディレクトリの `specdojo/product-branches/`）へ書く。exec ブランチの作成・再開・統合・撤去・`handoff apply` は、この記録を設定や現在のブランチより優先する。記録の無い前の版の run は、今までどおり使う時点で決める                                      |
| 2         | 人の schedule のタスクの worktree に、対象外の未 commit の変更があれば、消さずに一覧を示して止まる。作り直せる生成物と root 側が正本の記録は数えない。`--force` は今までどおり消す                                                                                                                                    |
| 3         | 通常の再実行・schedule の claim・`exec release --reset-worktree` が残骸を捨てる前に、未 commit の変更と未統合の commit を `exec-backup/<task>/<UTC>-<乱数>` のブランチへ退避し、場所と確かめ方を示す。1 つのリポジトリでも退避できなければ何も捨てずに止まる。`exec run --force-restart` は明示の破棄なので退避しない |
| 5         | 追跡ブランチの作成と削除、新しい remote の追加だけを比較から外す。hook・別名・利用者名・URL の書き換え、既存の remote の変更、push 先の変更などは今までどおり止まる                                                                                                                                                   |
| 8         | `repos` を持つ project では、git が 2.38 より古いと、`exec run`・`exec resume` などが agent を起動する前に、要る版と今の版を示して止まる。`doctor` は `git for repos` を不足として示し、終了コード 1 で終わる。版を読めないときは止めない                                                                             |
| 16        | `exec trial adopt` は、merge が進行中なら何も変えずに止まる。失敗したときに abort するのは、自分が始めた merge だけである                                                                                                                                                                                             |

No 3 の退避は、差分のファイルを別に作らず、未 commit の変更を退避のブランチの先頭の commit に入れた。ファイルの追加・削除・バイナリをそのまま残せ、1 か所で確かめられるためである。`.gitignore` の対象は退避に入らない。

### 5.2. CHANGELOG に書く事項

- プロダクトの統合先を run の開始時に記録し、途中で主 checkout のブランチや `integration_branch` を変えても、その統合先へ統合する。
- 失敗で残った worktree と exec ブランチを作り直す前に、未 commit の変更と未統合の commit を `exec-backup/` のブランチへ退避する。退避のブランチは自動では消えない。
- 人のタスクの worktree に対象外の変更が残っていると、撤去を止めて一覧を示す。
- 並行の作業による追跡ブランチの作成・削除と remote の追加で、run が `agent-git-state-write` で止まらなくなった。
- `repos` を宣言した project では git 2.38 以上が要る。古い git では `exec run` と `doctor` が版を示して知らせる。
- `exec trial adopt` が、利用者の進行中の merge を取り消さなくなった。

### 5.3. 確かめた結果

- cli で、足したテストと、統合・worktree・再開・trial・`doctor`・文の表などの関係するテスト 102 ファイル・1461 件を流し、すべて通った。
- 変更した TypeScript と Markdown を Prettier で整形した。
- 古い git は、版の応答を差し替えた偽の `git` で確かめた。実際の 2.38 未満の git では動かしていない。
- 再開後、親の型検査で見つかったテストの型の誤り（`reporter` に `null` を渡していた）を直し、`npm run typecheck` と `work-loss.integration.test.ts` が通ることを確かめた。
- 統合先を取り込んだ後の日本語版から `source_hash` を計算し直し、ずれていたリファレンス 3 件（exec・導入と設定・設定リファレンス）を更新した。英訳の内容が取り込んだ変更を含むことも確かめた。ガイド 3 件はずれていなかった。

### 5.4. 申し送り

- 型検査、eslint、文書の lint、全件のテストは、親の検証とオーケストレーターに任せる。
- 一時ファイル `tmp/ceg0-patch.py`（project の worktree の中）は、削除のコマンドが許可されず残った。統合の対象には入らない。
- 退避のブランチを一覧・掃除するコマンドは無い。要るかどうかは利用の様子を見て判断する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ewg0-audit-0200-exec-git|PJR-EWG0]]: 直した指摘の詳細
- [[specdojo:multi-repository-guide|複数リポジトリの運用ガイド]]: 統合先の記録と git の版
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]: 破棄前の退避と撤去の停止条件
- [[specdojo:exec-operation-guide|exec運用ガイド]]: 再実行・trial・git の設定の比較
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]: オプションの説明
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]: `doctor` の検査
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: `integration_branch` の効く時点
