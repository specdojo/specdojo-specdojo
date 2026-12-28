---
specdojo:
  id: prj-0001:pjr-65df-register-read-only-items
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
  registered_at: "2026-12-28T00:34:02Z"
  due_on: null
  completed_at: "2026-12-28T01:29:44Z"
  conclusion: 調べるだけの項目を --read-only で宣言でき、並べて流せて、ほかのファイルを変えると統合の前に止まるようにした。0.23.0 に入る
  commit_type: feat
  commit_scope: exec
---

# PJR-65DF 調べるだけの register 項目を、変更の対象と区別して流せるようにする

## 1. 概要

個票に読む場所を書くと変更の対象と読まれ、並列に流せず、最後に「変更が無い」で止まる。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 起きたこと: 型を読むだけの項目（PJR-5WRB・RS77 など）で、読む場所として書いた製品のフォルダと、バッククォートで囲んだフォルダの名前が、変更の範囲と読まれた。並べた run が 1 件ずつの待ちになり、終わった run は `no product changes in cli although the plan targets it` で止まった
- 今の回避: 個票からパスの記法を外して書き直している

## 3. 完了条件

- 起票と更新で、項目を「調べるだけ」と宣言できる（案: `register add --read-only`、`register update` での付け外し）。宣言は個票の Frontmatter に残り、schema にある。
- 宣言した項目の run は、個票に書いた場所を変更の範囲と読まず、ほかの run と並べて流せる。
- 宣言した項目の run は、製品の変更が無いことを理由に止まらない。対応結果が書かれていないときは、今までどおり止まる。
- 宣言した項目の agent が、個票と run の記録のほかのファイルを変えたら、統合の前に止まり、変えたファイルを示す。
- plan と agent への案内に、調べるだけで変えないことが出る。
- 宣言の無い項目の動きは変わらない。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                                                               |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | PJR-RS77 の対応結果を読んだ。PJR-5WRB の対応結果は、この worktree ではまだ書かれていない。使い捨てのリポジトリで、順番待ちと `no product changes` の停止を再現した |
| 2   | 直してテストを足す                     | DEV  | done | 宣言の欄・オプション・schema、変更の範囲、run の検査、plan と agent への案内を足し、テストで確かめた                                                               |
| 3   | 対応結果にまとめる                     | DEV  | done | 動かした結果、決めたことの理由、CHANGELOG の文案を「対応結果」に書いた                                                                                             |

## 5. 対応結果

### 5.1. 実施内容

調べるだけの項目だと、個票の Frontmatter の `read_only: true` で宣言できるようにした。宣言した項目の `exec run --register` は次のように動く。

- 変更の範囲: 個票に書いたパスを範囲と読まない。ほかの項目を待たず、待たせもしない。`--unknown-scope serialize` でも直列にしない。
- 製品の変更: 無くても止まらない。
- 対応結果: `todo`・`issue`・`change-request` で書かれていなければ、`read-only item did not write the results in its ticket` で止まり、`waiting` になる。
- ほかのファイルの変更: executor と reporter の後と、統合の直前に調べる。個票・登録簿の記録・この項目の run の記録のほかが変わっていれば、`read-only item changed files outside its ticket and run records` で止まり、変えたファイルを最大 50 件示す。commit した変更も見る。`--in-place` では、run の前からあった変更を数えない。
- 案内: plan の説明と、agent への指示の `# Read-only item` の節に、調べるだけで変えないことと、書いてよいファイルを書く。製品の commit の題名と本文は求めない。

### 5.2. 決めたこと

- 名前は案のとおり `register add --read-only` と `register update --read-only` にした。外すときは `--no-read-only` とした。今ある `-` での削除は値を取るオプションの作りで、値を取らないものには合わないためである。`--batch` では `read_only: true` / `false` と書く。
- `approach`・`targets`（と、`approach` を前提にする `target_path`・`target_rulebook`・`sources`）とは併記できない。どちらも「変える対象」を表し、宣言と食い違うためである。起票・更新・実行の前に拒み、schema でも禁じた。
- ほかの project への起票では、相手の SpecDojo が 0.23.0 以上であることを求める。古い相手では、必要な版を示して起票の前に止まる。
- `question`・`risk` は結果を result に書く種類のため、個票の対応結果を求めない。
- 宣言を外してから再開できる。再開は最初の plan を使うため、「宣言は外れた」という節を agent への指示に足した。統合先で外した宣言が、作業中の古い個票で戻らないようにもした。外すときは `register update` に `--commit` を付ける。commit しないまま再開すると、宣言が個票に戻る。

### 5.3. 使い捨てのリポジトリで動かした結果

一時フォルダに project と製品のリポジトリを作り、決まった動きをする偽の agent で流した。並べる 2 件は、起票も実行も CLI のプロセスとして動かした。ほかの場合は、同じコマンドをテストの中から呼んだ。同じ手順は `cli:tests/src/exec/register-read-only.integration.test.ts` に残した。

| 場合                                                              | 結果                                                                                                       |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 宣言なしの 2 件が同じ製品のファイルを挙げ、`--parallel 2`         | 1 件目が終わるまで 2 件目が `[scope] waiting` で待った。1 件目は `no product changes in app1` で `waiting` |
| `--read-only` で起票した 2 件が同じファイルを挙げ、`--parallel 2` | 2 件の agent が重なって動いた。どちらも製品の変更なしで `review` に進んだ                                  |
| 宣言した項目で、対応結果を書かない                                | `waiting`。理由は対応結果の未記入                                                                          |
| 宣言した項目で、project と製品のファイルを変える                  | 統合の前に `waiting`。理由に 4 件のパスが出た。戻して再開すると `review` に進んだ                          |
| 宣言した項目で、reporter がファイルを変える                       | 統合の前に `waiting`。理由にそのパスが出た                                                                 |
| 製品のファイルを変えて止まった後、宣言を外して再開                | 製品の変更が統合され、`review` に進んだ                                                                    |
| `--in-place` で、前からの変更がある                               | 前からの変更では止まらず、agent が変えたファイルだけを示して止まった                                       |

### 5.4. 成果物

- コード: `cli:src/register/`、`cli:src/exec/run/`（検査と案内は `cli:src/exec/run/read-only-item.ts`）、`cli:src/exec/register.ts`、`cli:src/shared/messages/`。
- schema: `cli:docs/specdojo/schemas/v1/register-item-frontmatter.schema.yaml` と `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`。
- 文書（日本語と英語）: コマンドリファレンス（register）、exec 運用ガイド、exec の結果のガイド、個票の rulebook。英語版の翻訳元のハッシュを更新した。業務データ定義の登録項目に `read_only` を足した。
- テスト: 起票・更新・一括・イベントの統合、変更の範囲、ほかの project への起票、上の表の場合。ヘルプとコマンドの形のスナップショットも更新した。

### 5.5. CHANGELOG に書く事項

- 区分: 追加
- 文案: 調べるだけの登録項目を、`register add --read-only` と `register update --read-only` で宣言できるようにしました。個票に書いた場所を変更の範囲と読まないため、同じ場所を読む項目を並べて流せます。製品の変更が無くても止まりません。agent が個票と run の記録のほかのファイルを変えると、統合の前に止まり、変えたファイルを示します。対応結果が書かれていないときも止まります。宣言は `register update --no-read-only` で外せます。`--approach`・`--target` とは一緒に使えません。宣言の無い項目の動きは変わりません（PJR-65DF）。

### 5.6. 残課題

- 運用メモの「個票からパスの記法を外す」という今の回避は、0.23.0 を入れた後に `--read-only` へ書き換えるとよい。
- 値を持つほかの任意の欄（`commit_type` など）も、統合先で消した後に止まった run を再開すると、古い個票の値が戻る場合がある。同じ関数がこれらの欄の削除を写さないことをコードで見ただけで、動かしては確かめていない。この項目では `read_only` だけを直した。

## 6. 関連ドキュメント

- 由来の項目: [[prj-0001:pjr-index]] の PJR-5WRB・PJR-RS77。
- 更新した文書: [[specdojo:command-reference-register]]、[[specdojo:exec-operation-guide]]、[[specdojo:exec-outcome-guide]]、[[specdojo:pjr-rulebook]]。
