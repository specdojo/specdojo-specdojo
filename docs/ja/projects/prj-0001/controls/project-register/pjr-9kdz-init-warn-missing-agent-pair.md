---
specdojo:
  id: prj-0001:pjr-9kdz-init-warn-missing-agent-pair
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
  registered_at: "2027-01-01T13:13:00Z"
  completed_at: "2027-01-01T16:56:57Z"
  conclusion: init で選んだ provider の agent の定義が足りないことと直し方を画面に示すようにした
  derived_from:
    - PJR-AE64
---

# PJR-9KDZ init で provider の agent の定義が足りないことを画面に出す

## 1. 概要

選んだ provider の原本に通常の executor か reporter の定義がないとき、今は何も知らせずに難易度ごとの割り当てから外す。続けたまま、足りないことを示す

## 2. 入力

- PJR-AE64 の No.2。入れる版は 0.24.0
- 場所は cli:src/init/exec-settings.ts の newExecDefaults と、既にある設定へ足す処理
- 最初に選んだ provider がこれに当たると、実行の案内も出ない（bps-init-optional の U-01）。案内が出ない理由も同じ表示で分かるようにする

## 3. 完了条件

- 選んだ provider の原本に通常の executor か reporter の定義がないとき、`init` は止まらず、足りない provider と、難易度ごとの割り当てから外したことを画面に出す。
- 直し方（名簿に定義を足すか、別の provider を選ぶ）が表示から分かる。
- 定義がそろっているときの出力と、書き出すファイルの中身は変わらない。
- `output_locale` が `en` のときは英語で出る（既存の出力がそうなっている場合）。
- 変えた動きのテストがある。全体のテストは親の検証で確かめる。
- 利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ                                       |
| --- | ------------------ | ---- | ---- | ------------------------------------------ |
| 1   | 表示とテストを足す | DEV  | done | 足したテストの実行は親の検証（結合テスト） |

## 5. 対応結果

- 名簿に通常の executor か reporter がいない provider について、足りない定義、難しさごとの割り当て（`routing`）から外したこと、直し方を標準出力に示すようにした。処理は止めない（`cli:src/init/exec-settings.ts`）。
- 実行の設定がすでにあるときは「外した」ではなく「足していない。すでにある割り当ては変えていない」と示す。同じ処理を使う `config scaffold --provider` でも出る（このコマンドの出力は今までどおり英語）。
- 最初に選んだ provider が当たるときは、続けて、次の手順に agent で実行する案内を出さない理由を示す（`cli:src/init/init.ts`）。
- 文は日本語と英語を用意し、`output_locale` に従う。書き出すファイルの中身を決める処理は変えていない。
- 結合テストを 4 件足した（複数の provider の 1 つが足りない、後から足す・日本語、最初の provider が足りない、定義がそろっている）。`CHANGELOG.md` の `[Unreleased]` に書いた。
- `init` を通しで動かす 2 件のテストは、`outputLocale: "en"` を明示した。`--yes` では端末の言語によらず既定の日本語で出るため、英語の文の確認が落ちていた。
- 仕様（`bps-init-optional` の `E-01`、`bac-init` の `C-17`）にはこの動きがすでに書かれていたため、変えていない。
- 直し方には、名簿を足した後に `routing` へ書くことまで含めた。選択済みの provider では、`init` を流し直しても `routing` は補われないためである。
- 残課題: なし。

### 5.9. 確かめと取り込み（specdojo-orchestrator、2027-01-02）

- 差分を読み、日本語と英語の表示、処理を止めないこと、書き出す中身が変わらないことを見た。日本語の環境で表示のテストが実際に落ちた経緯も確かめた。
- 統合ブランチに `develop` を取り込んで全テスト 12,634 件・型・lint の合格を確かめ、cli の `develop`（`024fad9d`）へ取り込んだ（GitHub へは未送信）。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-ae64-business-flow-decisions-1|PJR-AE64 業務の流れの文書を確定するための 7 つの判断]] の No.2
- 仕様: [[bps-init-optional]]、[[bac-init]]
