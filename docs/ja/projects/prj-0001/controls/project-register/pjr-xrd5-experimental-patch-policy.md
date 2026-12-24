---
specdojo:
  id: prj-0001:pjr-xrd5-experimental-patch-policy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-19T04:38:03Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T20:33:57Z"
  conclusion: 変更をどの版で出すかの分け方を、コマンドリファレンスの安定度の区分に書いた
---

# PJR-XRD5 experimental の変更をどの版で出すかを安定度の区分に書く

## 1. 概要

experimental の不具合の直しや名前・オプションの変更はパッチでも出してよく、stable にかかわる変更と新しい機能はマイナーで出す、という分け方をコマンドリファレンスの安定度の区分に足す。

## 2. 入力

- indie の判断（2026-12-19）: experimental（attach など）の変更はパッチリリースでもよい。
- 分け方の案: experimental の不具合の直しはパッチ。experimental の名前・オプション・出力の変更はパッチでもよいが CHANGELOG に書く。stable にかかわる変更と新しい機能はマイナー。

## 3. 完了条件

- `cli:docs/ja/specdojo/references/command-reference.md` の「安定度の区分（stable / experimental）」に、変更をどの版で出すかの分け方がある。
  - experimental の不具合の直しは、パッチで出してよい。
  - experimental の名前・オプション・出力の変更は、パッチで出してよいが、変更履歴に書く。
  - stable にかかわる変更と、新しい機能は、マイナーで出す。
- 同じ章の experimental の説明（「次の版で変わることがある」という趣旨の文）と食い違わない。版の番号の決まりを書いたほかの文書（リリースの手順など）があれば、食い違いが無いかを確かめ、直す必要があるものを対応結果に書く。
- 決まりを増やさない。上の 3 つに無い場合（stable の不具合の直しなど）で、今の文書から扱いが読み取れないものは、書き足さずに対応結果に挙げる。
- 文書だけの変更とし、コードは変えない。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                       |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 版の決まりに触れるほかの文書も確かめた     |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 文書だけの変更のため、テストは変えていない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証で確かめる           |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/references/command-reference.md` の「安定度の区分（stable / experimental）」に、変更をどの版で出すかの分け方を、完了条件の 3 つのとおりに足した。
- `cli:docs/en/specdojo/references/command-reference.md` の同じ箇所に訳を足し、`translated_from` を更新した。`index stale-translations --strict` は古い翻訳 0 件だった。

### 5.2. ほかの文書との突き合わせ

直す必要がある食い違いは無かった。

| 文書                                                       | 確かめた記述                                   | 判断                                                                                                   |
| ---------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 同じ章の experimental の説明                               | 次の版で移行の道なしに変わることがある         | 「次の版」はパッチも含むと読め、食い違わない                                                           |
| `cli:CONTRIBUTING.md` の「手順」                           | 0.x では minor が破壊的変更を表す              | stable を壊す変更はマイナーになり、食い違わない。experimental の変更をパッチで出せることは書いていない |
| [[specdojo:schema-versioning-standard\|Schema 版管理標準]] | schema の版を上げる変更は minor 版以上に載せる | 食い違わない                                                                                           |
| skill `prj-0001-release`、運用メモ                         | 版の選び方の記述は無い                         | 食い違わない                                                                                           |

### 5.3. 扱いが読み取れないもの

決まりは増やさず、文書には書き足していない。

- stable の不具合の直し: 「stable にかかわる変更」を文字どおり読むとマイナーになる。一方、`cli:SECURITY.md` は最新のマイナーの系列でセキュリティの修正を出すとし、0.19.1・0.19.2 では stable のコマンド（`register`・`update` など）の不具合もパッチで直している。
- experimental への新しい機能（オプションの追加など）: 「オプションの変更」と読めばパッチ、「新しい機能」と読めばマイナーになる。0.19.1・0.19.2 の変更履歴には「追加」の節がある。
- experimental の設定や文書のキーの変更: 今回の 3 つは名前・オプション・出力だけを挙げており、キーを含むかは書いていない。

次のアクション: 上の 3 点をどの版で出すかを indie が決める。決めた後、コマンドリファレンスの同じ箇所に足す。

### 5.4. CHANGELOG に書く事項

- 変更: CLI のコマンドリファレンスの「安定度の区分」に、変更をどの版で出すかの分け方を書きました。experimental の不具合の直しと、名前・オプション・出力の変更はパッチでも出します（後者は変更履歴に書きます）。stable にかかわる変更と新しい機能は、マイナーで出します（PJR-XRD5）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]: 変更した文書
- [[prj-0001:pjr-nn3c-cli-stability-labels|PJR-NN3C]]、[[prj-0001:pjr-8a9p-contract-stability-table|PJR-8A9P]]、[[prj-0001:pjr-b4pg-command-stability-scope|PJR-B4PG]]: 安定度の区分を扱った項目
