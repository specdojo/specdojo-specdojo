---
specdojo:
  id: prj-0001:pjr-yd67-cli-option-snapshot-test
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:52:04Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T02:32:08Z"
  conclusion: commander の木からオプション・位置引数・別名のスナップショットを作り、stable のコマンドの互換を壊す変更でテストが落ちるようにした。
---

# PJR-YD67 CLI のオプションのスナップショットのテストを足し、stable のコマンドの互換を壊す変更で落とす

## 1. 概要

commander の木からコマンドごとのオプションと位置引数を一覧にしたスナップショットを置き、stable のコマンドでの削除・改名・引数の変更をテストで止める。stable の条件の「形を機械で確かめる手段」の土台にする。

## 2. 入力

- indie との会話（2026-12-20）: コマンドの区分は stable 7・experimental 27。stable の条件（形を機械で確かめる手段と移行の道）のうち、CLI は今 --help の印と区分の表のテストだけで、stable のコマンドもオプションや出力を固定するテストが無い。オプションのスナップショットのテストと、約束の範囲（人向けの表示は約束しない）を書くことを土台にし、上げる候補は question で決める。

## 3. 完了条件

- specdojo-cli に、commander のコマンドの木を辿って、コマンドの経路ごとにオプション（フラグの名前、引数の有無と名前、既定値、必須か）と位置引数を一覧にするテストを足す。一覧はスナップショットのファイルとしてリポジトリに置く。
- 区分が stable のコマンド（`src/shared/command-stability.ts` の `commandStability` と `optionStability` で決まるもの）で、オプション・位置引数の削除・改名・引数の変更があるとテストが落ちる。足すのは落ちない。experimental のコマンドの変更は、スナップショットを更新すれば通る。
- スナップショットの更新の手順（コマンド 1 つで作り直せること）と、stable の変更で落ちたときの対処（移行のお知らせを付けるか、区分を見直すか）を、テストのファイルの冒頭か開発の文書に短く書く。どこに書いたかを個票の対応結果に書く。
- 検査: cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通し、`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業                                                                                | 担当 | 状態 | メモ                                                                                             |
| --- | ----------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | commander の木からコマンドの形を集め、stable の互換を壊す変更を探す補助を足す       | DEV  | done | `cli:tests/helpers/command-shape.ts`                                                             |
| 2   | スナップショットのテストとスナップショットのファイルを足す                          | DEV  | done | `cli:tests/src/shared/command-shape.test.ts`・`cli:tests/src/shared/command-shape.snapshot.json` |
| 3   | 更新の手順と、stable の変更で落ちたときの対処をテストのファイルの冒頭に書く         | DEV  | done | テストのファイルの冒頭のコメント                                                                 |
| 4   | 検査（typecheck・lint:ts・足したテスト）を通し、stable の削除で落ちることを確かめる | DEV  | done | `npm test` は親の検証で通す                                                                      |

## 5. 対応結果

- `cli:tests/helpers/command-shape.ts` を足した。commander の木を辿り、コマンドの経路ごとに別名・位置引数（名前・必須か・可変長か・既定値・選択肢）・オプション（フラグ、短い名前・長い名前、値の有無 `none`・`required`・`optional` と値の名前、可変長か、必須か、否定形か、既定値、選択肢、コマンドと異なるときだけ区分）を集める。説明などの人向けの表示は持たない。`help` は除く。
- 同じ補助の `findBreakingChanges` が、stable の経路で次を互換を壊す変更として返す。コマンド・別名・位置引数・オプションの削除や改名、位置引数の名前・必須か・可変長か・既定値の変更、オプションの短い名前・値の有無・値の名前・可変長か・否定形か・既定値の変更、必須への変更、選択肢を減らすこと、必須の位置引数・必須のオプションを足すこと。省略できるオプション・末尾の省略できる位置引数・コマンド・別名・選択肢を足すのは落とさない。区分は `commandStability`・`optionStability` の今の表を正とし、表から消えた経路はスナップショットに記録した区分で判定する。
- `cli:tests/src/shared/command-shape.test.ts` と `cli:tests/src/shared/command-shape.snapshot.json`（247 経路）を足した。テストは 2 つで、stable の互換の検査は常に流し、`-u` でも互換を壊す形ではスナップショットを書き換えない。全体の一致は vitest の `toMatchFileSnapshot` で比べ、足すことや experimental の変更は `-u` で作り直せば通る。スナップショットは commit の hook と同じ prettier の形に整えて書く。`routine publish --date` の既定値が実行日になるため、テストでは時刻を 2000-01-01 に固定して作る。補助の振る舞いのテスト 4 件も同じファイルに置いた。
- 更新の手順と、stable の変更で落ちたときの対処は、`cli:tests/src/shared/command-shape.test.ts` の冒頭のコメントに書いた。更新は `npx vitest run --config vitest.unit.config.ts tests/src/shared/command-shape.test.ts -u` の 1 コマンド。落ちたときの対処は、古い形を hidden の別名として残して `warnDeprecated` と移行のお知らせを付けるか、decision を経て区分を experimental に見直すか、移行の期間を終えて消すと決めたときだけ `SPECDOJO_ALLOW_BREAKING_COMMAND_SHAPE=1` を付けて作り直すか、のどれか。
- 確かめたこと: cli で `npx tsc -b --noEmit`（`npm run typecheck` と同じ）、足した 2 ファイルへの eslint、prettier の検査、足したテスト（6 件）と既存の `command-stability.test.ts` が通る。スナップショットの stable の `init` に今の CLI に無いオプションを仮に足すと、`-u` を付けても 2 件とも落ち、ファイルは書き換わらないことを確かめて戻した。`npm test` は親の検証で通す。
- 残課題: [[specdojo:command-reference|コマンドリファレンス]] の「約束ごとの一覧」の「CLI のコマンドとオプション」の行の「形を確かめる手段」は、まだ「`--help` の印、コマンドの区分の表とのテスト」のまま。スナップショットのテストを足すことと、約束の範囲（人向けの表示は約束しない）は、区分を上げる候補を決める question の後に書く。

### 5.1. CHANGELOG に書く事項

- なし（テストだけの変更で、利用者に影響が無い）。

オーケストレーターの確かめ（2026-12-20）: cli の feature/prj-0001/cli-option-snapshot-test を develop に取り込み（95bb163）、develop で command-shape.test.ts の 6 件が通った。テストは stable のコマンドの削除・改名・引数の変更（必須の追加を含む）で落ち、-u でも書き換えない。足すのと experimental の変更はスナップショットの作り直しで通る。更新の手順と落ちたときの対処はテストのファイルの冒頭に書いてある。親の検証（typecheck・lint:ts・単体・統合）も通っている。申し送り: オプションを足す項目はスナップショットの更新が要る。並べて流す項目どうしで command-shape.snapshot.json が衝突しうる。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: 安定度の区分とコマンドの区分の表（影響先）。
