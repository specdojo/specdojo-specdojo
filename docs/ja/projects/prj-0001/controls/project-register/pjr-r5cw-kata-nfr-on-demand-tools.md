---
specdojo:
  id: prj-0001:pjr-r5cw-kata-nfr-on-demand-tools
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:18:35Z"
  derived_from:
    - PJR-1HKX
---

# PJR-R5CW 非機能と運用の型が、常に動くサービスを前提にしている

## 1. 概要

稼働率・時間帯・通知・バックアップの取得などの指標が常駐のサービスを前提とし、都度起動する CLI、配布する package、閲覧だけの文書サイトに当てはめにくい。未決の目標値の書き方も型によって違う

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:dss-rulebook` の「正本と適用方法」と「検証・変更管理と関連文書」（6.2・6.8）は、UIS から試作を作る業務 GUI を前提にしている。閲覧だけの文書サイトには UIS も試作も無く、書き方に困った。直し方の案: UIS が無い画面では、組み立てた実物の確認を試作の代わりにできると明記する。（実行 `T-FULL-DOCS-12MW`）
- `specdojo:dss-rulebook` の「状態の見せ方」（5 章の表と 6.6）は入力を持つ GUI の状態を必須にしている。閲覧だけの画面では該当なしが多い。直し方の案: 入力の無い画面では、要注意・データ無し・組み立て時の失敗を状態の例に挙げる。（実行 `T-FULL-DOCS-12MW`）
- 指摘は正本に照らして直した。照合のため、`sac-usability`、`clis-index`、成功基準と受入条件の SC-03、Quick Start ガイド、exec worktree 運用ガイド、`nfr-index` の該当箇所と、採点の目印の検査の実装を読んだ。これらには plan の宣言された参照範囲に明示のない資料が含まれる。sample は形式と分量の比較だけに使った。rulebook と recipe の使い分けの詳細は executor の報告に記載がないが、型の気づきとして `specdojo:nfr-recipe` の指摘がある。 未解消の指摘と次の行動は次のとおり。 - F009: `nfr-usb-001`（100%）と `nfr-usb-002`（10 分以内）の `_ASSUMPTION_` は PO が未承認のため残した。PO が最初の測定の前に 2 つの基準と `nfr-usb-002` の起点を承認し、承認後に目印を外す。 - F001・F007: `nfr-usb-003` の上限は宣言された資料に根拠がないため候補値を置かなかった。PO が追加した考え方を確かめ、最初の被験者の 2 週間の記録がそろったときに上限を決める。`nfr-usb-004` は PO と PM が SC-03 の作業時間の上限を決めた後に承認する。 削除・統合の根拠は次のとおり。`nfr-usb-004` の備考にあった決定者と正本の説明は、未決の表と導線に任せた。「1 人でも介助が要れば fail」の言い直しは、要件一覧の「全員」「全被験者」に任せて測定方法から削った。`nfr-usb-002` の「終点に達しない場合も fail」は残した。ほかに表の前置き文、重複する起点と測り直しの文、補足、導線の行を削り、PJR-PZVF の段落は測定・検証方法の冒頭へまとめた。 F008 では、`--force-restart` と `exec worktree remove --force` を worktree の破棄の例とした。ほかの `--force` は、作り直せない未 commit の内容を上書きしうるなら分母に含める扱いとした。QE による一覧の洗い出しは `sac-usability` の `_TODO_` のままである。（実行 `T-FULL-DOCS-AE0S`）
- `specdojo:nfr-usability-rulebook` の「操作性要件一覧」は、`基準` を数値と単位か網羅条件で書くとしており、未決の値の書き方が無い。`specdojo:nfr-recipe` の「決まっていない値」は `_UNDECIDED_` を置いて備考に書くとしている。直し方の案: rulebook に、未決なら `_UNDECIDED_` と決まるまでの判定のしかたを備考に書く例外を足す。（実行 `T-FULL-DOCS-D4JG`）
- 同 rulebook の「運用要件一覧」と `specdojo:nfr-recipe` の運用の指標の例は、バックアップの取得処理があることを前提にしている。Git の remote を控えとし専用の取得処理が無い場合の指標（未送信の commit の扱い、復元演習の合格率）が無い。直し方の案: 取得処理が無い場合の指標の例を足す。（実行 `T-FULL-DOCS-HRCP`）
- specdojo:nfr-recipe の frontmatter の `rulebook` と `sample` は信頼性（nfr-reliability）を指すが、8 分冊で共通の recipe である。直し方の案は、共通の recipe として扱える指定に改める。（実行 `T-FULL-DOCS-KMDK`）
- `specdojo:nfr-recipe` 第4.7節と `specdojo:nfr-maintainability-sample` 第3章で未決事項の配置方針が異なります。recipe に同章内の別表も許容すると明記するか、sample の未決事項を備考へそろえる案です。（実行 `T-FULL-DOCS-TG6K`）
- specdojo:nfr-recipe 第4.7節は保守性の未決事項を要件一覧の備考に置くとしているが、specdojo:nfr-maintainability-sample 第3章は別表にまとめており、配置方針が食い違う。今回は主 rulebook の許容範囲で既存形式を優先した。改善案は recipe に同章内の別表も許容すると明記するか、sample の未決事項を備考へそろえること。型そのものは未変更。（実行 `T-FULL-DOCS-TG6K`）
- `specdojo:nfr-availability-rulebook` の6.2〜6.4と `specdojo:nfr-availability-template` の2〜4章は対象時間帯と月間稼働率を前提とする一方、対象は都度起動するツール群で分母が未定義である。都度起動型における対象時間の定義例、月間稼働率の適用可否・代替指標の判断方法を追加する案を申し送る。型自体は変更していない。（実行 `T-FULL-DOCS-D55Y`）
- `specdojo:nfr-index-rulebook` / 箇所: 「5. 本文要件」「6.1. 概要（対象範囲・管理方針）」「6.2. カテゴリ一覧（8カテゴリ）」「6.5. 関連ドキュメント導線」 / 困った点: (1) カタログの `done_criteria` および採点観点（F002・F007・F009・F014）では技術前提・責務境界、カテゴリ別の優先度、未作成の分冊がある段階での整備方針と影響が求められるが、rulebook の 5章・6.1節・6.2節にこれらの要求がない。(2) 6.5節はカテゴリごとに導線を置くよう求める一方、未作成の分冊が複数ある段階で行ごとに `（なし）` と未作成理由を並べると冗長性観点（F010・F011）の重複指摘を受ける。 / 直し方の案: (1) 6.1節に対象システムの技術前提・責務境界と段階整備時の方針・影響を含める旨を追記し、5章・6.2節のカテゴリ一覧に優先度（重視する判断軸）を含める規定を追加する。(2) 6.5節に分冊の作成状態は3章だけを正本とし、未作成カテゴリが複数ある場合は導線表で 1 行に集約して3章を参照してよい旨を明記する。（実行 `T-FULL-DOCS-nfr-index-070`）
- `specdojo:nfr-integrity-rulebook` と `specdojo:nfr-integrity-template` の整合性境界の表は 2 列で、更新が途中で失敗したときに保つ状態を書く場所がない。完了条件の「トランザクション境界の制約として参照できること」を満たすため、本書では 3 列目「更新が途中で失敗したとき」を足した。直し方の案: template の表に任意の列として足し、rulebook の「適用範囲・前提条件」に書く内容として挙げる。（実行 `T-FULL-DOCS-ECS5`）
- `specdojo:nfr-integrity-rulebook` は、今の実装で満たせない要件や、測定手段がまだない要件の書き場所を定めていない（機密性・安全性には「例外運用」がある）。本書では「測定・検証方法」に「検知の不足」として書いた。直し方の案: 「測定・検証方法」の記述ガイドに、手段の不足と決まるまでの判定の扱いを書く、と足す。（実行 `T-FULL-DOCS-ECS5`）
- `specdojo:nfr-maintainability-rulebook` の「全体方針」は、中核の 3 要件（切り分け・切り戻し・軽微変更の反映）を未決に回さないことと、利用者が決める閾値を推測で埋めず `_UNDECIDED_` で残すことを同時に求めている。中核の値が未承認の題材では両立しない。直し方の案: 中核の要件は根拠を添えた `_ASSUMPTION_` の提案値でよいことと、承認までの判定の扱いを書く。（実行 `T-FULL-DOCS-ZWMB`）
- `specdojo:nfr-maintainability-rulebook` の用語定義「ロールバック時間」は、稼働中のサービスを直前の版へ戻す形だけを想定している。公開済みの版を消さず新しいパッチで直す配布物（npm の package など）では、完了の時点が決まらない。直し方の案: 配布物では、戻すパッチの公開を完了とする例を足す。（実行 `T-FULL-DOCS-ZWMB`）
- `specdojo:nfr-maintainability-rulebook` の本文要件と `specdojo:nfr-maintainability-template` に、ログの粒度や変更の設計の制約を書く場所がない。成果物カタログの `done_criteria` はこれらの制約として参照できることを求めている。直し方の案: 「保守性要件一覧」の記述ガイドに、設計への制約を表の下に書く形と、記録の充足・変更の根拠の追跡の指標の例を足す。（実行 `T-FULL-DOCS-ZWMB`）
- `specdojo:nfr-operations-rulebook` の「適用範囲・体制前提」は、何分で次の段へ上げるかを必須とし、通知を送る監視を前提にしている。担当が記録を読みに行く非専任の体制では、分の段階を書けない。直し方の案: 通知が無い場合は「確認の間隔」と「次の確認の機会までに扱いを決める期限」で書いてよいと足す。（実行 `T-FULL-DOCS-HRCP`）
- specdojo:nfr-performance-rulebook と specdojo:nfr-performance-template の負荷条件は、同時操作数・RPS と時間帯を前提にしている。CLI では時間帯が意味を持たず、データ量（文書の件数）が負荷を決める。直し方の案は、時間帯と RPS は該当する場合だけ書くと注記する。（実行 `T-FULL-DOCS-KMDK`）
- specdojo:nfr-performance-rulebook の「位置づけ」の表は `opd-*` を必須とするが、常駐しないツールには性能の運用監視の対象がほぼ無い。直し方の案は、運用監視を「監視する場合は必須」にする。（実行 `T-FULL-DOCS-KMDK`）
- `specdojo:nfr-reliability-rulebook` の「信頼性要件一覧」と `specdojo:nfr-reliability-template` の「適用範囲・前提条件」。指標の例と区分が、営業時間のある常駐の業務システムを前提にしており、都度起動する CLI では MTBF・対象時間帯・システム停止中の行が合いにくい。直し方の案: 都度起動のツールでは実行ごとの失敗率を使い、当たらない区分は理由を書いて省けると一文足す。（実行 `T-FULL-DOCS-4Q7Y`）
- `specdojo:nfr-reliability-template` の「適用範囲・前提条件」の表。正しく止まった処理（検査の不合格や守りによる停止）の数え方の行がなく、失敗と混ざりやすい。直し方の案: 「意図した停止」の行を足す。（実行 `T-FULL-DOCS-4Q7Y`）
- `specdojo:nfr-reliability-rulebook` の「位置づけ」は `nfr-integrity` を挙げていないが、template と sample の導線の表にはある。直し方の案: rulebook の表に `nfr-integrity` を任意の行として足す。（実行 `T-FULL-DOCS-4Q7Y`）
- `specdojo:nfr-reliability-rulebook` の「測定・検証方法」は、現在の実装が基準を満たさない見込みのとき、その課題と是正の追跡先をどこに書くかを定めていない。そのため備考の欄に詰め込みやすい。直し方の案: 要件一覧の表の下に「現状の課題」を箇条書きで置き、登録簿の項目と担当の Role code を書く、という一文を足す。（実行 `T-FULL-DOCS-RNWV`）
- `specdojo:nfr-security-safety-rulebook` の「例外運用」は、失効日がまだ決まらない例外の書き方（`_UNDECIDED_` を置けるか、決まるまで有効とみなすか）を定めていない。直し方の案: 期限が未決の例外は有効と扱わず、決める役割と判断の時機を書く、と足す。（実行 `T-FULL-DOCS-7QNW`）
- `specdojo:nfr-usability-rulebook` の「本文要件」と「関連ドキュメント導線」、`specdojo:nfr-usability-template` の導線の表は、画面を `uis-*` だけで示している。CLI が主な題材では操作とエラー表示の正本が `clis-*` になり、置き場所が無い。直し方の案: 「画面仕様（`uis-*`）または CLI 仕様（`clis-*`）」とし、template に CLI 仕様の行を足す。（実行 `T-FULL-DOCS-D4JG`）
- `specdojo:opd-rulebook` の「本文要件」は `opd-index` の章の差分を同じ見出しで置くとするが、`opd-index` の章が大部分 `_UNDECIDED_` の場合に、分冊が具体化してよい範囲が分からない。案: 「記述ガイド」の「差分を持つ章」に、差分元が未決の項目は分冊で決めず、未決のまま実装・規範にある事実だけを補足する旨を足す。（実行 `T-FULL-DOCS-4HEE`）
- `specdojo:opd-access-control-sample` は利用者アカウントを持つ業務システムが題材で、provider の認証情報、CI の権限、利用者ログインを持たないツールの書き方の例が無い。rulebook の「差分を持つ章」は補足・具体化・例外の区別を求めるが、差分元がすべて未決のときの扱いが書かれていない。直し方の案: 「差分元が未決の項目は、具体化の提案として `_ASSUMPTION_` を付ける」と記述ガイドに足す。（実行 `T-FULL-DOCS-0YRZ`）
- `specdojo:opd-index-rulebook` の第 7 章は数値・測定期間のない目標を禁止する一方、根拠のない値を決められない下書きでは未決の目標を記載する必要がある。draft に限る未決値の表記と確定前の判定不能の扱いを明示する案がある。recipe は未宣言。（実行 `T-FULL-DOCS-opd-index-020`）
- specdojo:opd-index-rulebook の「記述ガイド」と「本文要件」に、未承認の目標の案（非機能要件の提案値）を SLO・KPI の表へ載せる書き方と、未決事項の決定の分担を概要の1か所にまとめる指針がない。そのため、値が全て未決のままになるか、同じ分担を各章で繰り返しやすい。直し方の案: 「案は `_ASSUMPTION_` と出典の要件 ID を付けて載せ、承認前は判定しない」「全章に共通する分担は概要に一度だけ書く」を加える。（実行 `T-FULL-DOCS-opd-index-075`）
- specdojo:opr-template の第4章は優先度別の行を要求するが、優先度・初動期限が未決の段階で具体的な手順を区別しにくい。未決時の記載例と暫定条件の扱いを template または sample に追加するとよい。recipe は未宣言。（実行 `T-FULL-DOCS-PGWW`）
- `specdojo:opr-rulebook` の「本文要件」は分冊にも全章を求めるため、障害対応の分冊ではバックアップ・アカウント・問い合わせが参照か「範囲外」だけの章になる。直し方の案は、分冊では該当しない章を概要の 1 つの表にまとめて省略できるようにすること。また recipe が未宣言である。（実行 `T-FULL-DOCS-PW95`）
- `specdojo:tsd-rulebook` の「本文要件」と `specdojo:tsd-template` の「採用技術と設定値」に、ライセンスと版の方針を書く場所がない。一方、カタログの tsd の `done_criteria` は「技術的制約・ライセンス・バージョン方針が識別できること」を求める。直し方の案: 本文要件の「採用技術・設定」に、ライブラリを採用する場合の条件付きの要件として版の方針とライセンスを足し、template に任意の小節を置く。（実行 `T-FULL-DOCS-2NPV`）
- `specdojo:tsd-template` の「採用設定一覧」は設定値を持つ基盤（DB など）を前提とした 6 列で、多数のライブラリの一覧に使うと「設定項目」「適用範囲」がほぼ同じ値になる。本書では実行時の依存と開発ツールの 2 表に分け、列を変えた。直し方の案: ライブラリやツールチェーンの場合の列の例（技術・版の範囲・用途・設定の正本・制約・確認方法）を `specdojo:tsd-rulebook` の「採用設定の表」に足す。（実行 `T-FULL-DOCS-2NPV`）

## 3. 完了条件

- 可用性・信頼性・性能・運用・保守性の型に、都度起動する道具と配布物の例と指標がある。
- 未決の基準の書き場所が、nfr の recipe・rulebook・sample でそろっている。
- 運用設計と運用手順の分冊で、該当しない章と未決の段階の書き方がある。
- 技術仕様の型に、ライセンスと版の方針を書く場所がある。閲覧だけの画面のデザインの型の書き方がある。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
