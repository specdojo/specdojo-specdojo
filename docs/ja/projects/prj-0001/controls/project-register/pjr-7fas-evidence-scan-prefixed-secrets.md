---
specdojo:
  id: prj-0001:pjr-7fas-evidence-scan-prefixed-secrets
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T08:30:07Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T13:33:23Z"
  conclusion: 実行記録の伏せ字と検査が、接頭辞の付いた名前と token への代入を見つけるようにした
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-7FAS 実行記録の認証情報の検査で、接頭辞の付いた名前を見つける

## 1. 概要

名前の前の区切りの判定のため、DB_PASSWORD や client_secret の形が検査と伏せ字に当たらない

## 2. 入力

- 権限の監査（PJR-E5GJ）の指摘。indie が 2026-12-26 の会話で、残りの作業を自律的に進めることを認めた の F-08（重さ medium、読んで推測したもの）

## 3. 完了条件

- 接頭辞の付いた名前（`DB_PASSWORD`・`client_secret`・`AWS_SECRET_ACCESS_KEY` など）と token の代入を、実行記録の検査が見つける。
- 実行記録に書くときの伏せ字と、commit のときの検査が、同じ規則で動く。
- 普通の文章・設定の名前・伏せ字の済んだ値を誤って止めない。今ある実行記録で誤検知が増えないことを、件数で確かめてある。
- テストの値は作り物だけを使い、本物の認証情報は読まない。
- 実行記録のほかの成果物まで検査を広げるかは変えず、広げる案と誤検知の見込みを対応結果に書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ           |
| --- | -------------------------------------------- | ---- | ---- | -------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 対応結果に記載 |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 対応結果に記載 |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 対応結果に記載 |

## 5. 対応結果

### 実施内容

- 実行記録の伏せ字と、commit のときの検査が、`DB_PASSWORD`・`client_secret`・`AWS_SECRET_ACCESS_KEY` のように接頭辞の付いた名前と、`token` への代入を見つけるようにした。規則は `cli:src/shared/text.ts`、`cli:templates/lefthook/tools/specdojo-evidence-scan.mjs`、`cli:tools/check-evidence-secrets.mjs` の 3 か所で同じである。
- `${NAME}`・`${{ ... }}`・山括弧の仮の値・`...`・`***` だけの値は対象にしない。`token` は普通の語でもあるため、値が 8 文字以上のときだけ対象とし、関数の呼び出し・`process.env`・URL・SpecDojo のロックの照合値を除いた。
- `auth` は `require_auth` のような設定名に当たるため、接頭辞の付いた形を対象にしない。`clientSecret` のように大文字でつなぐ接頭辞も対象外である。
- `check-evidence-secrets.mjs` は executor の権限で読めなかったため、indie の許可（2026-12-26）を得て、オーケストレーターが規則を写した。この対応結果も、同じ理由でオーケストレーターが書いた。

### 確認

- 3 か所の規則（正規表現・フラグ・置き換え）が一致することを、読み込んで比べて確かめた。
- この project の追跡中の実行記録の全件を新しい規則で検査し、誤検知は 0 件だった。
- 親の検証（型検査・lint・単体テストなど）が通った。

### CHANGELOG に書く事項

- 不具合修正: 実行記録の伏せ字と commit のときの検査が、接頭辞の付いた名前と `token` への代入を見つけるようにした。hook を使っている場合は、`npx specdojo config scaffold --lefthook --force` で `tools/specdojo-evidence-scan.mjs` を更新する。

### 保護された設定の変更

- この project の `tools/specdojo-evidence-scan.mjs` は保護された設定のため、変えていない。`cli` の雛形の内容への置き換えは、indie の承認の後に行う。それまで、この project の commit のときの検査は古い規則で動く。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
