---
specdojo:
  id: prj-0001:pjr-nept-init-timezone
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
  registered_at: "2026-12-29T08:54:01Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T10:00:28Z"
  conclusion: init で時間帯を読み取り、登録簿の日付と Dev Container の両方に設定するようにした。UTC の環境では書かず、変え方を示す。
  derived_from:
    - PJR-86F4
---

# PJR-NEPT init で時間帯を決め、登録簿の日付と Dev Container の両方に設定する

## 1. 概要

既定が UTC のため、日本の朝 9 時前に起票・完了すると一覧の日付が前の日になる。init がホストの時間帯を読み、登録簿の日付の設定と Dev Container の時刻の両方に使う。

## 2. 入力

- 決定は PJR-86F4 の案 C（indie、2026-12-29）。init の質問は増やさない。
- 登録簿の設定は `run.register_date_timezone`（IANA の名前。既定は UTC）。対話の init は project を後で作るため、config init --project で project を足すときも同じ扱いにする。
- 時間帯は、設定で変えられる。読み取れないときや IANA の名前でないときは、設定を書かず今までの既定のままにする。
- Dev Container の中で init を流すと、コンテナの時間帯が UTC のことがある。UTC と読めたときに利用者の時間帯と取り違えない扱いを決め、画面に示す。
- すでに導入した利用者の設定は変えない。足し方を案内する。日時の記録そのもの（Z の付いた UTC）は変えない。

## 3. 完了条件

- 新しい導入で、project の設定の `run.register_date_timezone` と、配布する Dev Container の時刻が、同じ時間帯になる。使った値と変え方が画面に出る
- 既にある設定の値は上書きしない。読み取れないときは設定を書かず、止まらない
- テストは実行する環境の時間帯に左右されない
- 導入済みの利用者への案内が、ガイドと設定リファレンスに日英である。変更履歴に書く文案が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                         | 担当 | 状態 | メモ                                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `cli:src/init/` と `cli:src/devcontainer/`、`cli:templates/devcontainer/` で時間帯を設定する | DEV  | done | 読み取りと画面の文は `cli:src/shared/host-time-zone.ts` にまとめた。値は描画の時に入れるため、`cli:templates/devcontainer/` は変えていない |
| 2   | `cli:docs/ja/specdojo/guides/register-operation-guide.md` と設定リファレンス、英語版を直す   | DEV  | done | コマンドリファレンス（setup）の日英と、設定の schema の説明も合わせた                                                                      |
| 3   | 使い捨てのリポジトリで導入を試す                                                             | PM   | open | 担当が PM で、コンテナの作成はホスト側の操作のため executor は行わない。確かめる点は対応結果の「残ること」に書いた                         |

## 5. 対応結果

### 5.1. 実施内容

- `init`・`config init --project`・引数なしの `config init` は、project を新しく作るときに、実行した環境の時間帯を `run.register_date_timezone` に書く。`init --devcontainer` は同じ値を `devcontainer.json` の `containerEnv.TZ` に書く。質問は増やしていない。
- 使った値か書かなかった理由と、変える場所を、画面の「時間帯」の行に出す。`--dry-run` でも出す。
- 対話の `init` で先に Dev Container を作るときも、環境の時間帯を使う。後で project を作るときに `.devcontainer/` があれば変えず、合わせ方を示す。
- 既にある設定は書き換えない。既にある project の Dev Container を新しく作るときは、設定の値に合わせ、設定に無ければ `TZ` を書かない。`devcontainer scaffold` も同じにした。
- `update` は、手で変えた `TZ` を戻す差分も、`TZ` の無い写しに足す差分も出さない。
- `devcontainer.json` の原本に `containerEnv` が無ければ作って `TZ` を書き、object でなければ書かずに続ける。親の検証の単体テスト 2 件が、項目の無い場合を考えていなかったために失敗したので直した。既存のテストは変えず、項目が無い場合と形が違う場合のテストを足した。
- テストは、読み取る時間帯を差し替えるか、時間帯を渡して確かめる。

### 5.2. 決めたこと

- UTC（`Etc/UTC`・`GMT` などを含む）と読めたときは、設定に書かない。利用者の時間帯が UTC なのか、コンテナの既定なのかを区別できず、書かなくても動きは既定の UTC と同じためである。画面では、コンテナの中で実行した場合は自分の時間帯を書くように示す。
- Node.js が返すことのある古い名前（`Asia/Calcutta` など）は、今の名前（`Asia/Kolkata`）に直して書く。Debian の新しい tzdata は古い名前を別の package に分けており、コンテナの `date` が UTC になりうるためである。

### 5.3. CHANGELOG に書く事項

0.23.0 の「変更」に入れる。

> `init` と `config init` が、新しい project の設定に、実行した環境の時間帯を `run.register_date_timezone` として書くようにしました。`init --devcontainer` と `devcontainer scaffold` は、同じ時間帯を `devcontainer.json` の `containerEnv.TZ` に書きます。今までは既定の UTC のままで、日本時間の朝 9 時前に起票・完了した項目の日付が、一覧で前の日になっていました。時間帯が UTC のときと読み取れないときは書かず、理由と変える場所を画面に示します。すでにある設定と `.devcontainer/` は変わりません。導入済みの場合は、登録簿運用ガイドの「状態遷移とコマンド」の手順で足してください（PJR-NEPT）。

### 5.4. 残ること

- 検査とテストは、完了条件に従って executor では流していない。親の検証で確かめる。
- 作業 3 では、使い捨てのリポジトリで `init --devcontainer` を流し、設定と `containerEnv.TZ` が同じ値になることと、作ったコンテナの `date` がその時間帯になることを確かめる。ベースイメージに tzdata があることは、executor では確かめていない。
- 変更履歴（`cli:CHANGELOG.md`）には書いていない。取り込むときに上の文案を入れる。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-86f4-register-date-timezone-default|PJR-86F4 登録簿の日付と Dev Container の時刻を、利用者の時間帯に合わせるか]]
- 影響先: [[specdojo:register-operation-guide|登録簿運用ガイド]]、[[specdojo:specdojo-config-reference|SpecDojo 設定リファレンス]]、[[specdojo:command-reference-setup|CLIコマンドリファレンス（setup）]]
