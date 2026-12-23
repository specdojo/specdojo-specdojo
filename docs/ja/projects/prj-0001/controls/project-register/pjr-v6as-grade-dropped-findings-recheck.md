---
specdojo:
  id: prj-0001:pjr-v6as-grade-dropped-findings-recheck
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
  registered_at: "2026-12-23T12:21:18Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:31:26Z"
  conclusion: 指摘が根拠を失ってすべて外れた観点を要再確認として残し、level と verdict を良くしない
---

# PJR-V6AS grade で、根拠が消えて指摘が全部外れた観点を、満点にせず要再確認として残す

## 1. 概要

前回と同じ指摘の引用が本文に見つからずに全部外れると、その観点の level が元の値に関係なく 4 になる。引用元が消えたことと問題が直ったことは同じではないため、要再確認として残し、前回の指摘を見せない採点を促す

## 2. 入力

- 0.19.2 の外部のレビュー（ChatGPT、2026-12-23）の指摘。オーケストレーターがコードと照らして当たっていると確かめ、indie が起票を承認した
- 該当は cli の src/grade/previous-findings.ts の levelAfterDrop。残った指摘が無いと 4 を返す。level 3 以下には指摘が要るという契約に合わせるためである

## 3. 完了条件

- 根拠の引用が本文に見つからず、ある観点の指摘がすべて外れたとき、その観点を「要再確認」として grade の結果に残す。外す前の level・severity と、外した理由（引用なし・引用が本文にない）も残し、後から確かめられる。
- 要再確認の観点がある採点は、点数や判定が上がっても「直って良くなった」とは扱わない。判定・点数の中でどう扱うか（level を元のまま保つ、上限を付ける、点数から除くなど）は executor が決め、比べた案と理由を対応結果に書く。外した指摘の本文は、今までどおり採点の指摘には数えない。
- 採点の表示と一覧で、要再確認の観点と、`--without-previous-findings` で採点し直すコマンドが分かる。前回の指摘を見せない採点が通れば、要再確認は消える。
- 指摘の一部だけが外れたとき、新しい指摘、`--without-previous-findings` を付けた採点の動きは変えない。前の版で作った grade の結果もそのまま読める。schema に欄を足すときは任意の欄にする。
- 実際の採点の記録（`docs/ja/projects/prj-0001/execution/` の grade の結果）で、すべて外れて level が 4 になった観点の件数を数え、対応結果に書く。
- テストで、すべて外れた場合（元の level が 1〜3、引用なしと引用が本文にない場合）・一部だけ外れた場合・要再確認の後に採点し直した場合・古い結果を読む場合を確かめる。
- `cli:docs/ja/specdojo/references/command-reference-grade.md` の説明を合わせる。
- 整形・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                  |
| --- | ---------------------------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 採点の記録で件数を数え、扱いの案を比べて決める | DEV  | done | 多くて 20 観点と推定した。level を保ち verdict に下限を付ける案にした |
| 2   | 結果・表示・判定を直す                         | DEV  | done | grade result に任意の欄 `recheck` を足し、各表示に出した              |
| 3   | テストと説明を合わせる                         | DEV  | done | 関係する単体テストが成功。全件は親の検証で確かめる                    |

## 5. 対応結果

指摘がすべて外れた観点を `recheck` に残し、level を外す前の値のまま保つようにした。

### 5.1. 記録の件数

`grade/results/` の Git の履歴で、`previous_findings.dropped` が 1 以上の結果は 5 文書、外れた指摘は計 21 件だった。前回は指摘があり、今回は指摘がなく level 4 になった agent の観点は、次の 21 件である。

| 文書                                    | 外れた指摘 | 該当の観点 | verdict の変化               |
| --------------------------------------- | ---------- | ---------- | ---------------------------- |
| `bes-index`                             | 8          | 8          | `needs-work` から `pass`     |
| `tsd-home-mac-dev-server`               | 5          | 5          | `needs-work` のまま（71→78） |
| `stsd-register-entry`                   | 4          | 6          | `needs-work` のまま（80→93） |
| `specdojo:kinuya-accounting-bac-sample` | 3          | 2          | `pass` のまま（91→95）       |
| `opr-agent-cli-update`                  | 1          | 0          | `needs-work` のまま（60→58） |

- _ASSUMPTION_: 記録には件数しか残らず、外れた観点と、評価者が指摘を取り下げた観点を区別できない。`stsd-register-entry` は外れた指摘が 4 件なので、すべて外れた観点は多くて 4 件である。前回に指摘がなかった観点への再掲が外れた場合も数えられず、全体は多くて 20 件とみる。
- `kinuya-accounting-bac-sample` 以外の 4 文書の採点は、記録の commit `28bd2da83` の後に `822c46d5d` で戻されている。今の作業ツリーの結果に `dropped` が 1 以上のものはない。

### 5.2. 扱いの決定

| 案                                           | 評価                                                                               |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| level を保つだけ                             | score は上がらないが、major が件数から消えるため `needs-work` が `pass` になりうる |
| level に一律の上限を付ける                   | 元が level 1・2 の観点は上がってしまう                                             |
| 点数から除く                                 | 低い観点が平均から抜け、score が上がる。採点ごとに母数も変わる                     |
| 要再確認があれば一律に `pass` にしない       | minor だけで `pass` だった文書まで落ち、外れる前より厳しくなる                     |
| level を保ち、verdict に下限を付ける（採用） | 外した指摘が残っていた場合と同じ score・verdict になり、良くも悪くもしない         |

- verdict の下限は、外した指摘に `blocker` があれば `fail`、`major` があれば `needs-work` とする。severity は前回より軽くしない。
- minor だけなら `pass` になりうるため、要再確認がある `pass` では `evidence_baseline` を更新しない。
- 前回の指摘を示した採点では要再確認を引き継ぐ。`--without-previous-findings` の採点か、示す指摘が残っていない採点が済むと消える。後者は plan に前回の指摘が載らず、条件が同じためである。

### 5.3. 変更したもの

- `cli:src/grade/previous-findings.ts`・`cli:src/grade/apply.ts`・`cli:src/grade/result.ts`・`cli:src/shared/grade-result.ts`: 要再確認の記録・引き継ぎ・level と verdict の保持・読み込みの検査。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 任意の欄 `recheck`（`viewpoint`・`level`・外した指摘の `severity`・`reason`・`message`）。
- `cli:src/grade/run.ts`・`cli:src/grade/command-plan.ts`・`cli:src/dashboard/dashboard.ts`・`cli:src/review/grade.ts`・`cli:packages/docs-site/.vitepress/`: `grade run`・`grade list`・dashboard・review plan・文書サイトに、観点と採点し直すコマンドを出す。`grade list` の標準出力はパスだけのままとし、標準エラーに出す。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 説明。
- `cli:tests/`: `previous-findings`・`review/grade`・`dashboard`・`grade-records` の単体テスト。

### 5.4. CHANGELOG に書く事項

- 前回と同じ指摘が根拠を失ってすべて外れた観点を、level 4 にせず「要再確認」（grade result の任意の欄 `recheck`）として残す。level は外す前の値を保ち、verdict も外した指摘が残っていた場合より良くしない。`--without-previous-findings` で採点し直すと消える。

### 5.5. 残課題

- 文書サイトの要約（`GradeSummary.vue`）の見た目は、ブラウザーで確かめていない。
- 以前の版で level 4 になった結果は、さかのぼって要再確認にしない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-bqxf-grade-copies-previous-findings|PJR-BQXF]]: 根拠のない再掲を外す仕組みを入れた項目
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
