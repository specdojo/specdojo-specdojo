---
specdojo:
  id: prj-0001:pjr-qtpk-new-command-findings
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
  registered_at: "2026-12-28T06:00:06Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T10:19:46Z"
  conclusion: 0.23.0 で足す新しいコマンドの不具合を直した。検査の失敗は 7、検査を聞けないときは 8 で終わる。英語の型の確定、行番号の引用符なしの指定、途中で落ちた確定の扱いも直した。
  derived_from:
    - PJR-5YE6
---

# PJR-QTPK 0.23.0 の新しいコマンドで見つかった不具合を直す

## 1. 概要

英語の型を確定できない、一括の更新で行番号のキーを引用符で囲まないと拒否される、などを、0.23.0 の公開の前に直す。

## 2. 入力

- 由来は PJR-5YE6 の対応結果の F1〜F8 と U1〜U6。入れる版は 0.23.0
- オーケストレーターが 2026-12-28 に使い捨てのリポジトリで試した結果。F1 は起きない（併用はどれも、別の検査が記帳の前に拒否する）。U1 と U4 は起きる。U2 は、単体と同じ文で拒否される。U3 は、run の統合先の記録を使うため当たらない
- U4 の再現は、`init --kata-locale en` の後に `kata eject --id specdojo:bac-rulebook` と `specdojo:bac-sample` を流し、`status` を `draft` にして `kata confirm bac` を流すと「no rulebook with this name」で止まる。日本語の設定では確定できる

## 3. 完了条件

- `kata_locale` が `en` のリポジトリで、英語の置き場の型を `kata confirm` で確定できる。日本語の正本と英語の訳の両方があるときは、今までどおり正本だけを上げ、訳のハッシュを合わせる
- `register update --batch` の `work_rows` で、`no: 1` を引用符なしで書いても行を選べる。リファレンスの例と注意も合わせてある
- `wait-checks` が、`gh` の 1 回の呼び出しの時間切れだけでは待機を終えず、失敗のログを取れなくても検査の失敗を示す番号で終わる
- 「検査が落ちた」「検査を聞けなかった」「送信が失敗した」を、終了コードで区別できる。`--checks-timeout` などを `--wait-checks` なしで指定すると拒否し、時間は `<duration>` の書き方でも渡せる
- `kata confirm` が途中で落ちたときに、確定の記録の無い `ready` が残らないか、残ったことを次の実行で知らせる。引数と設定の誤りは標準エラーに出す
- 併用の拒否について、リファレンスと `--help` の文が実際の動きと合っている
- どれもテストで確かめてある。リファレンスは日本語と英語を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                                       |
| --- | ------------------------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | `kata confirm` の英語の型・途中の失敗・誤りの出力 | DEV  | done | 個票の「入力」の U4 の手順もテストにした   |
| 2   | 一括の更新の行番号のキー                          | DEV  | done | 引用符のあるキーも今までどおり使える       |
| 3   | `wait-checks`・`guarded-push` の番号と時間の指定  | DEV  | done | 実際の `gh` は使わず、模した応答で確かめた |
| 4   | 調べるだけの宣言と併用の拒否の文                  | DEV  | done | 動きは変えず、`--help` とテストを足した    |
| 5   | リファレンス（日本語・英語）と連携仕様            | DEV  | done | 英語版 3 件の翻訳元のハッシュを更新した    |

## 5. 対応結果

### 5.1. 直したこと

- `kata confirm`
  - 日本語の正本が無い文書は、`kata_locale` の置き場（`en` なら `docs/en/specdojo/`）から探す。正本があれば、今までどおり正本だけを上げ、訳のハッシュを合わせる。
  - 確定の記録を、型のファイルより先に書く。途中で強制終了しても、記録の無い `ready` は残らない。例外で失敗したときは、ファイルを戻して記録も消す。
  - 引数と設定の誤りを標準エラーに出す。同じ関数を使う `kata` のほかのコマンドも変わる。
- `register update --batch` の `work_rows` は、`no: 1` を引用符なしで書いても行を選べる。引用符ありとなしの両方がある行は、何も書かずに拒否する。
- `wait-checks` と `guarded-push --wait-checks`
  - `gh` の 1 回の呼び出しの時間切れでは終わらず、全体の上限まで次の取得で続ける。
  - 最後に取得した一覧に失敗があれば、ログの取得の失敗・時間切れ・取得の異常が起きても、検査の失敗の番号で終わる。
  - 時間を `30m` のような `<duration>` でも渡せる。整数の秒もそのまま使える。
  - `guarded-push` は、`--wait-checks` なしの `--checks-timeout`・`--checks-start-timeout`・`--checks-interval` を、Git を動かす前に拒否する。
- `register add` と `register update` の `--read-only` の `--help` に、併用できない指定を書いた。`--target-path`・`--target-rulebook`・`--source` の併用は記帳の前に拒否され、リファレンスの文と合っていることをテストで確かめた。

### 5.2. 終了コードの割り当て

| 番号        | 意味                                                                  |
| ----------- | --------------------------------------------------------------------- |
| 0           | 検査がすべて成功                                                      |
| 1、128 以上 | 待機の前の失敗（引数・設定・範囲の誤りか、`git push` の番号そのまま） |
| 2〜6        | 今までどおり（2 は待機全体の時間切れだけ）                            |
| 7           | 検査が落ちた                                                          |
| 8           | 検査を聞けなかった（通信・権限・応答の異常、対応しない push URL）     |

検査の失敗を 1 のままにしなかったのは、`git push` の拒否も 1 を返し、`guarded-push --wait-checks` で送信の失敗と区別できないためである。

### 5.3. CHANGELOG に書く事項

`kata confirm`・`wait-checks`・`--wait-checks`・`register update --batch` の `work_rows` と `--read-only` は 0.23.0 で初めて出すため、不具合の修正ではなく「追加」の文に含める。

- `kata confirm`: `kata_locale` の置き場の型も確定できる。
- `wait-checks`: 終了コード 7（検査の失敗）と 8（検査を取得できない）、時間の `<duration>` の指定、`--wait-checks` なしの `--checks-*` の拒否。
- `--read-only`: 今の文は `--approach`・`--target` だけを挙げている。`--target-path`・`--target-rulebook`・`--source` も併用できない。
- 変更: `kata` のコマンド（`list`・`show`・`status`・`eject`・`install`）が、誤りを標準出力ではなく標準エラーに出す。終了コードは変わらない。前の版からある動きの変更なので、「変更」に書く。

### 5.4. 確かめたこと

- 変えた機能のテストを、対象のファイルに絞って流し、通った。全件のテストと lint は親の検証で確かめる。
- 実際の GitHub に対する `wait-checks` の動きは、executor からは確かめていない。

### 5.5. 残課題

- 公開の前に、オーケストレーターが実際の commit（検査の成功と失敗）で `wait-checks` を流し、0 と 7 で終わることを確かめる。
- `CHANGELOG.md` に「CHANGELOG に書く事項」を反映する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5ye6-new-commands-review-0230|PJR-5YE6]]: 指摘の元
- [[specdojo:command-reference-orchestrator|CLI コマンドリファレンス（オーケストレーター）]]
- [[specdojo:command-reference-setup|CLI コマンドリファレンス（セットアップ）]]
- [[specdojo:command-reference-register|CLI コマンドリファレンス（登録簿）]]
- [[ifx-cmd-github-cli|GitHub CLI のコマンド連携仕様]]
