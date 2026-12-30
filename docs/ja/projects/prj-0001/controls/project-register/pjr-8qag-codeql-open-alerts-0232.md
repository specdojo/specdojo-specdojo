---
specdojo:
  id: prj-0001:pjr-8qag-codeql-open-alerts-0232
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
  registered_at: "2026-12-30T13:53:13Z"
  due_on: null
  completed_at: "2026-12-30T14:09:29Z"
  conclusion: 警告 34 と 30 は値の埋め込みを直し、29 は悪用できる経路が無いため理由を付けて閉じる
  derived_from:
    - PJR-24MP
---

# PJR-8QAG main に残る CodeQL の警告 3 件の影響を確かめ、直すか閉じるかを決める

## 1. 概要

正規表現への値の埋め込み 2 件と、コマンドの起動 1 件の警告が main に残っているため

## 2. 入力

- 2026-12-30 の main（36fc04ea）で未対応の警告は 3 件。34 は 0.23.1 の main で、30 と 29 は 0.23.0 より前に出た。0.23.2 の PR で新しく出た警告は無い
- 場所: 34 は cli:src/register/item.ts の 316 行、30 は cli:src/exec/executor-outcome-checks.ts の 157 行、29 は cli:src/exec/parent-validation.ts の 670 行

## 3. 完了条件

- 警告 34・30・29 のそれぞれについて、外から渡った値で起きることと、影響の有無を根拠とともに書いている
- 直すものは、値を正規表現や起動の引数として安全に扱う形に直し、動きが変わらないことを自動テストで確かめている
- 直さないものは、理由と、GitHub で閉じるときの文案を書いている。GitHub での操作は人が行う
- 検査とテストの全体は親の検証で確かめる

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                             |
| --- | -------------------------------- | ---- | ---- | -------------------------------- |
| 1   | 3 件の影響を確かめ、扱いを決める | DEV  | done | 34・30 は直し、29 は閉じる       |
| 2   | 直すものを直し、テストを足す     | DEV  | done | テストの実行は親の検証で確かめる |

## 5. 対応結果

### 5.1. 影響と扱い

3 件とも、今の呼び出し方では悪用できる経路が無い。34 と 30 は小さな変更で直せるため直し、29 はコマンドの起動そのものが機能のため閉じる。

| 警告 | 箇所（`cli`）                             | 外から渡る値と、起きること                                                                                                                                      | 影響 | 扱い   |
| ---- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ------ |
| 34   | `src/register/item.ts` の `titleFromBody` | 個票のファイル名から取った ID を正規表現へ埋め込む。ID は `PJR-` と英数字 4 文字に限られ、記号は入らない。関数へ直接別の値を渡すと、照合がずれるか例外になる    | なし | 直す   |
| 30   | `src/exec/executor-outcome-checks.ts`     | agent の出力にあるコードフェンスの記号と長さを正規表現へ埋め込む。記号はバッククォートか `~` だけ、長さは数値で、出力の内容がパターンとして解釈されることはない | なし | 直す   |
| 29   | `src/exec/parent-validation.ts` の起動    | 下の説明を参照                                                                                                                                                  | なし | 閉じる |

29 の起動するコマンドは、固定の一覧にある npm script である。外から渡る値は次のとおり。

- 関係するテストだけを流すときの、テストのファイル名。`--` の後ろに引数の配列で並ぶ。`tests/` で始まるため、npm や vitest のオプションにはならない。ファイル名は executor も決められるが、そのテストの中身は vitest が実行するので、ファイル名を通じて権限が増えることはない
- 作業ディレクトリ。コマンドの文字列には連結しない
- `PATH` と `ComSpec`。利用者の実行環境として信頼する（PJR-FY4Q・PJR-1QN8 の #4 と同じ判断）

POSIX では shell を介さず、script の shell へ渡すときの escape は npm が行う。Windows の `npm.cmd` は共通の escape（`platformSpawn`）を通す。

### 5.2. 変更

- 34: ID を `escapeRegExp` で逃がしてから埋め込む。`cli:tests/src/register/item.test.ts` に、大文字小文字の扱いと記号を含む値のテストを足した
- 30: 値を埋め込む正規表現をやめ、固定の正規表現で閉じの行を拾って、記号と長さを比べる。`cli:tests/src/exec/executor-outcome-checks.test.ts` に、閉じの判定のテストを足した
- 29: 製品のコードは変えない。`cli:tests/src/exec/worktree-process.integration.test.ts` に、shell の記号を含むファイル名がそのまま引数になることのテストを足した（Windows では飛ばす）

### 5.3. 閉じる理由の文案

GitHub での操作は人が行う。

| 警告 | GitHub の理由 | 文案                                                                                                                                                                                                                                                                  |
| ---- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 29   | Won't fix     | `Runs allowlisted npm scripts with an argument array and shell set to false. The only repository-derived arguments are test file paths under tests/, after "--". Windows shims use the shared cmd.exe escaping. PATH and ComSpec are the user's trusted environment.` |

### 5.4. 残ること

- _ASSUMPTION_: 警告の規則名と画面の説明は読めていない（executor には GitHub の警告の読み取りが許可されない）。扱いは箇所のコードから判断した。29 を閉じる前に、画面の指摘が起動の引数・環境に関するものかを照らし、違う場合は見直す
- 34 と 30 は、直しが `main` に入った後の解析で消えることを確かめる
- Windows 実機での npm script の引数の escape は確かめていない
- `CHANGELOG.md` に書く事項はない（製品の動きは変わらない）

## 6. 関連ドキュメント

- [[prj-0001:pjr-fy4q-codeql-open-alerts|PJR-FY4Q]]（起動の経路の判断の元）
- [[prj-0001:pjr-1qn8-codeql-open-alerts-after-split|PJR-1QN8]]（親の検証の起動を想定どおりとした判断）
