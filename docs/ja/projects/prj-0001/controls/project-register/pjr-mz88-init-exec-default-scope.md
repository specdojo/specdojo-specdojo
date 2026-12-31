---
specdojo:
  id: prj-0001:pjr-mz88-init-exec-default-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-31T10:16:22Z"
---

# PJR-MZ88 init で agent の実行の設定を最初から入れる範囲を決める

## 1. 背景

init の直後は agent に実行を任せる設定が無く、使いたいときに init --exec の追加が要る。最初から入れる provider の範囲を決める

## 2. 入力

- indie の提案（2026-12-31）: 使いたいときにすぐ使えるように、全ての agent の設定を初期で入れておいたほうがよいのではないか
- PJR-EVNR の決定（2026-12）: init は provider とニックネームだけを聞き、ほかは要るときに足す
- 0.23.3 と 0.24.0 の開発版で確かめた: 選んだ provider の agent の定義と権限の設定は、今の init でも入る。足りないのは .specdojo/agent-members.yaml と .specdojo/exec-defaults.yaml の 2 ファイル
- 全 provider を入れると、難しい作業は claude、中くらいは codex、簡単な作業は opencode に振り分けられる。使わない道具にも仕事が回り、実行が止まる
- 後から 2 つ目の provider を init --exec で足しても、すでにある 2 ファイルには何も足されない。どの案でも直す

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

2026-12-31 に indie が決めた。

- `init` は、選んだ provider によらず、全 provider の agent の実行の設定（agent の定義・権限の設定・名簿・起動の設定）を最初から置く。
- 仕事の割り当てと、オーケストレーターの起動用の script は、選んだ provider だけにする。
- 理由: 後から別の provider を使うたびに `main` を更新して各 project に取り込む手間が無くなる。一方で、使わない道具に仕事が回ったり、`doctor` が導入を求めたりしないようにする。

| 案                                                           | 採否   | 理由                                                        |
| ------------------------------------------------------------ | ------ | ----------------------------------------------------------- |
| A. 選んだ provider の設定だけを置く                          | 不採用 | 後から足すたびに `main` の更新と取り込みが要る              |
| B. 全部置いて、全部に割り当てる                              | 不採用 | 使わない道具に仕事が回り、`doctor` が毎回警告する           |
| B の改良版。全部置き、割り当てと script は選んだ分だけにする | 採用   | 上の 2 つの欠点が無い。使わない設定が 20 ファイルほど増える |
| C. 今のまま                                                  | 不採用 | 実行を任せる前に、毎回追加が要る                            |

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
