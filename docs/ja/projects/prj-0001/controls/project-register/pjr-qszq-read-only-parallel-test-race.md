---
specdojo:
  id: prj-0001:pjr-qszq-read-only-parallel-test-race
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
  registered_at: "2026-12-28T07:17:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T15:18:32Z"
  conclusion: 読み取り専用の 2 件の並行を確かめるテストを、固定の待ちから開始の待ち合わせに変えた。0.23.0 に入る。
  derived_from:
    - PJR-15MW
---

# PJR-QSZQ 並行の実行を確かめるテストが、混んだときに落ちないようにする

## 1. 概要

読み取り専用の 2 件が並んで動くことを確かめる統合テストが、負荷の高いときに落ちる。開始の順を偶然に頼らない形に直す。

## 2. 入力

- 2026-12-28 16:07 に、`cli:tests/src/exec/register-read-only.integration.test.ts` の「run side by side when they are read-only」が 1 度落ちた。記録は start・end・start・end で、期待は start・start・end・end だった。出力に `[scope] waiting` は無く、2 件は待たされていない。同じテストは単独で 3 回とも通った
- 入れる版は 0.23.0。製品の動きは変えない

## 3. 完了条件

- 2 件が並んで動くことを、偽の agent がもう 1 件の開始を待ち合わせるなど、機械の速さに頼らない方法で確かめている。待ちには上限があり、並ばないときは理由の分かる失敗になる
- 製品の側を、並べずに順に流すよう変えたときは、このテストが落ちることを確かめてある
- 宣言しない 2 件が順に動くことを確かめるテストは、今の意味のまま通る。同じ作りのテストがほかに無いかを調べ、結果を対応結果に書いてある
- 製品のコード・`CHANGELOG.md`・保護された設定は変えない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ                               |
| --- | -------------------------------------------------- | ---- | ---- | ---------------------------------- |
| 1   | 偽の agent がもう 1 件の開始を待ち合わせる形に直す | DEV  | done | 上限は 90 秒                       |
| 2   | 製品の側を順に流すよう変え、テストが落ちるかを見る | DEV  | done | 落ちた。製品のコードは元に戻した   |
| 3   | 同じ作りのテストがほかに無いかを調べる             | DEV  | done | 3 件あった。直すかは判断を申し送る |

## 5. 対応結果

変えたファイルは `cli:tests/src/exec/register-read-only.integration.test.ts` だけである。

- **待ち合わせ**: 読み取り専用の 2 件の偽の agent は、固定の 3 秒待ちをやめ、もう 1 件の start が記録に出るまで待つ。90 秒待っても来なければ `alone` を記録して先へ進み、テストは「the other item did not start within 90s, so the two did not run side by side」と記録の中身を出して落ちる
- **宣言しない 2 件のテスト**: 確かめる内容と 3 秒待ちは変えていない。重なったときに記録へ出すための待ちであり、待ち合わせにすると順に動くときに必ず上限まで待つため
- **確かめ**: 直した後、2 件のテストは通った（全体で 23 秒）。`cli:src/exec/run/change-scope.ts` の `scopeOverlap` を、読み取り専用でも重なりありと返すよう一時的に変えると、`PJR-CC22 alone` を理由に落ちた（103 秒）。負荷をかけた状態での実行は試していない

同じ作り（別のプロセスを決まった時間だけ待たせ、重なることを期待する）のテストは、ほかに次の 3 件がある。この項目の範囲の外のため変えていない。

| テスト                                                                                                                | 待ち   |
| --------------------------------------------------------------------------------------------------------------------- | ------ |
| `cli:tests/src/exec/resource-limits.integration.test.ts` の「does not apply the cap to an explicitly named executor」 | 4 秒   |
| 同じファイルの「runs both executors at once when the cap is omitted」                                                 | 4 秒   |
| `cli:tests/src/exec/queue-command.integration.test.ts` の「runs lane argv through real children …」（`peak` が 2）    | 0.1 秒 |

1 つのプロセスの中で重なりを数えるテスト（`parent-validation.test.ts`・`queue-lanes.test.ts`・`run-parallel.test.ts` など）は、別のプロセスの起動の遅れを受けないため数えていない。`vscode` には該当がない。

残課題: 上の 3 件を同じ待ち合わせの形に直すかを決める。待ちが最も短い `queue-command.integration.test.ts` を先にするのがよい。

## 6. 関連ドキュメント

- [[prj-0001:pjr-15mw-release-0222]]: この項目の派生元
