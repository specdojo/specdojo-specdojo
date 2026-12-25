---
specdojo:
  id: prj-0001:pjr-pe0w-glossary-lp-terms
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-12-25T11:52:56Z"
  completed_at: "2026-12-25T21:54:55Z"
  conclusion: 用語 4 語を用語集に足した。indie の指摘で、継続的仕様工学の定義（正本の「SpecDojo の考え方」と用語集）に要求と要件を加えた
  derived_from:
    - prj-0002:PJR-Z6NM
---

# PJR-PE0W LP と概要ガイドで使う 4 語の訳を用語集に足す

## 1. 概要

理解の負債・継続的仕様工学（CSpE）・道場・Spec道（仕様道）は、英語の文書と LP で訳が決まっているが 0.20.0 の用語集に見出しが無い。用語集に足すかを決めて反映する

## 2. 入力

- 案: 理解の負債 = comprehension debt、継続的仕様工学 = Continuous Specification Engineering (CSpE)、道場 = dojo、Spec道（仕様道） = Spec-Dō (the way of specification)。出典は英語の概要ガイドで、LP の英語のページも同じ訳を使っている
- 0.20.0 の用語集（v0.20.0 の `gl-*.yaml`）を検索し、4 語とも見出しが無いことを確かめた。道場は gl-planning.yaml の備考に出るだけである
- 合言葉「記して、形にして、磨き続ける。」の訳は Record, give it form, and keep sharpening it. である。用語ではなく文なので、用語集に入れるかは prj-0001 で決める。LP だけの売り文句と画面の部品の語は対象に含めない
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: 訳の案と出典がそろっているため、feature ブランチに用意し、用語集に足すかは indie が朝に確かめてから develop へ取り込む

## 3. 完了条件

- 用語集に「理解の負債」「継続的仕様工学（CSpE）」「道場」「Spec道（仕様道）」を足し、訳を入力の案に合わせる。意味は、`specdojo-philosophy` と概要ガイドの記述だけから書き、出典を示す。置く用語集のファイルは、既存の分類に合わせて選び、理由を対応結果に書く。
- 英語の概要ガイドなどの公開の文書で、4 語の訳が入力の案と一致している。違う所は、直さずに対応結果に挙げる。
- 合言葉の文は用語集に入れない（用語ではないため）。
- 用語集の schema の検査と、英訳の対応するファイルの更新・古い翻訳 0 件が通る。
- 保護された設定と `CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」を書く。
- 統合先は feature ブランチとし、develop への取り込みは indie の確認の後に行う。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 4 語とも見出しが無いことを確かめ、置き場を `gl-common` に決めた                        |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `gl-common.yaml` に 4 語を足した。用語集に英語版のファイルは無く、英訳の更新は要らない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | schema・用語の参照・整形の検査が通った。古い翻訳の全件の確かめは、統合の前に人が行う   |

## 5. 対応結果

### 5.1. 用語集に足した語

`cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml` に次の 4 語を足した。意味は「SpecDojo の考え方」と概要ガイドの記述から書き、各語の `source` に出典を示した。

| 用語 ID                                          | 用語           | 英語名                               | 別名                     |
| ------------------------------------------------ | -------------- | ------------------------------------ | ------------------------ |
| `tm-common-comprehension-debt`                   | 理解の負債     | comprehension debt                   | -                        |
| `tm-common-continuous-specification-engineering` | 継続的仕様工学 | Continuous Specification Engineering | CSpE                     |
| `tm-common-dojo`                                 | 道場           | dojo                                 | -                        |
| `tm-common-spec-do`                              | Spec道         | Spec-Dō                              | 仕様道、Spec道（仕様道） |

- 置き場を `gl-common` にした理由: 4 語は README・ガイド・考え方の文書にまたがる横断の語で、[[specdojo:gl-rulebook|用語集 作成ルール]] は横断の概念を `gl-common` に集め、[[specdojo:translation-standard|翻訳標準]] は複数の領域で使う語の訳をここで引くと定めている。技と流のある `gl-kata` は型の記述の語を扱うため、選ばなかった。
- 入力の案の括弧書き（CSpE と the way of specification）は英語名に含めず、初出の書き方として注記に書いた。流（Ryu）などの既存の語と同じ形である。
- 合言葉の文は足していない。

### 5.2. 公開の文書の訳との照合

`cli` の英語の README と `docs/en/` の 4 語の訳は、次の 1 か所を除いて入力の案と一致した。完了条件に従い、直していない。

| 場所                                                   | 今の訳                              | 入力の案                           |
| ------------------------------------------------------ | ----------------------------------- | ---------------------------------- |
| `cli:docs/en/specdojo/guides/waza-guide.md` の 50 行目 | Spec-do (the way of specifications) | Spec-Dō (the way of specification) |

LP のページはこのタスクのリポジトリに無いため、照合していない。

### 5.3. 検証

- 用語集の schema の検査・用語の参照の検査・Prettier・表示ページの生成が通った。
- 翻訳元の文書は変えていないため、この変更で古くなる翻訳は無い。4 語を使う英語の文書のうち、考え方の 2 件とガイド 3 件（概要・技・シビックテック入門）は、記録した翻訳元のハッシュが今の原文と一致した。
- 全件を調べる `specdojo index stale-translations --strict` は、executor の権限で起動できなかった。統合の前に `cli` で流し、0 件を確かめる。

### 5.4. CHANGELOG に書く事項

- 用語集（共通）に「理解の負債」「継続的仕様工学（CSpE）」「道場」「Spec道（仕様道）」を足し、英語の訳を定めた（PJR-PE0W）。

### 5.5. 残ること

- indie が 4 語の追加を確かめてから、feature ブランチを develop へ取り込む。
- 技の全体ガイドの英語版の訳を直すかを決める。

## 6. 関連ドキュメント

- [[gl-common|用語集（共通）]]: 4 語を足した用語集
- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]、[[specdojo:specdojo-overview-guide|SpecDojo概要ガイド]]: 意味の出典
- [[specdojo:translation-standard|翻訳標準]]: 訳語の正本の決まり
- [[prj-0001:pjr-6k3c-debt-terms-relation|PJR-6K3C]]: 理解の負債の訳を comprehension debt のままとした決定
