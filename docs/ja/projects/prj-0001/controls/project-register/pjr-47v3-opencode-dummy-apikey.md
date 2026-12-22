---
specdojo:
  id: prj-0001:pjr-47v3-opencode-dummy-apikey
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-22T02:44:11Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:51:47Z"
  conclusion: OpenCode の設定例から認証情報の形をしたダミーの値の行を外し、ダミーである理由を本文に書いた。
  derived_from:
    - PJR-Y7DE
---

# PJR-47V3 OpenCode の設定例のダミーの API キーの書き方を直す

## 1. 概要

tsd-ollama-opencode・tsd-omlx-opencode の設定例の認証情報の形をしたダミー値が、採点の記録の秘密の検査に当たって採点が残せないため、検査を弱めずに済む書き方に直す

## 2. 入力

- 2026-12-22 の採点（deliv-r2・r5・r6）で、この 2 文書の記録が evidence-secret-scan に当たって commit されなかった。検査は回避しない

## 3. 完了条件

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md` と `tsd-omlx-opencode.md` の設定例にある `"apiKey": "not-needed"` のような、認証情報の形をしたダミーの値の書き方を直す。採点者がこの行を指摘に引用すると、採点の記録が commit 前の秘密の検査（`evidence-secret-scan`）に当たり、2026-12-22 に 3 回、採点が残せなかった。
- 検査の決まり（`cli:src/` の evidence の秘密の検査）を読み、検査を弱めずに済む書き方を選ぶ。例: opencode の設定が環境変数の参照を受け付けるならそれを使う、または値をプレースホルダにしてダミーであることを本文で説明する。今の `opencode.json` の実物（`project:opencode.json`）と食い違わないことを確かめる。
- ダミーの値が、認証を持たない Ollama・oMLX に対して SDK の必須の項目を満たすためのものだと、本文に書く（採点の指摘）。
- 検査の決まり自体は変えない。変えたほうがよいと判断したら、案を対応結果に書く。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                            |
| --- | ---------------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 秘密の検査の規則を読み、当たらない書き方を選ぶ | DEV  | done | 環境変数の参照も当たるため、値の行を省く        |
| 2   | 2 文書の設定例と説明を直す                     | DEV  | done | ダミーの値の説明を `tsd-ollama-opencode` に追加 |
| 3   | `opencode.json` の実物との整合を確かめる       | DEV  | done | 実物は変えず、省略したことを例と本文に明記      |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`: 設定例から `apiKey` の行を省いてコメントに替え、正本の `opencode.json` に入っている値と、それがダミーである理由を本文に書いた。疎通確認の `curl` から、ダミーの値を送る `Authorization` ヘッダーを外した（Ollama は認証を持たないため不要。ヘッダーの行も検査に当たる）。
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`: Ollama との違いを述べる文からダミーの値を外し、[[tsd-ollama-opencode]] の参照に替えた。設定例には元から `apiKey` がない。
- 実物の `project:opencode.json` は `ollama-local` に `not-needed` を持ち、`omlx` は `apiKey` を持たない。文書の説明と一致する。

### 5.2. 書き方を選んだ理由

検査は、キー名の後に `:` か `=` と空でない値が続く形をすべて認証情報とみなす。opencode の環境変数の参照（`{env:...}`）も、プレースホルダも当たるため、値の行を書かない形にした。

### 5.3. 前提と異なった点

- 完了条件は、ダミーの値を SDK の「必須の項目」を満たすものとする。公開元の `@ai-sdk/openai-compatible` のソース（main、2026-12-22）では `apiKey` は省略できるため、本文は「項目を埋めるためのダミー」とし、省略できることを併記した。導入済みの opencode で省略して動くかは確かめていない。
- oMLX は API key ありで動かす構成であり、ダミーの値を使わない。ダミーの説明は Ollama についてだけ書いた。

### 5.4. 検査の決まりについて

変更は要らないと判断した。値の中身でダミーを見分ける例外は、本物の認証情報を見逃す余地を作る。

### 5.5. 残課題

- 検査のスクリプトは executor の環境で実行の承認が得られず、該当する 3 規則（`bearer-token`、`quoted-credential`、`credential-assignment`）と同等の正規表現を `grep` で照合した。2 文書に該当はない。スクリプトそのものでの確認は残る。
- 同じ形のダミーの値が `cli:templates/opencode/README.md` にも残る。範囲の外のため変えていない。この文書を採点するときは同じ理由で止まりうる。

### 5.6. CHANGELOG に書く事項

- Ollama と oMLX の opencode 接続定義で、認証情報の形をしたダミーの値を設定例から外し、値の意味を本文で説明しました（PJR-47V3）。

## 6. 関連ドキュメント

- [[tsd-ollama-opencode]]
- [[tsd-omlx-opencode]]
