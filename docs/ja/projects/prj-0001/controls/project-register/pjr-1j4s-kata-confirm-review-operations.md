---
specdojo:
  id: prj-0001:pjr-1j4s-kata-confirm-review-operations
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T23:57:33Z"
  due_on: null
  completed_at: "2026-12-28T01:06:10Z"
  conclusion: 運用の型 8 種のうち、3 種は確定してよく、1 種は直し、4 種は見出しと宣言の決定が要ることがわかった。採点の不合格は、廃止した sample の古い記録だった
  commit_type: docs
  commit_scope: kata
---

# PJR-1J4S 運用と運用テストの型 8 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `opd-index`・`opd`・`opr-index`・`opr`・`cop-index`・`cop`・`otp-index`・`otp`
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の実行記録にある、cli の採点の結果のフォルダ。読むだけで、変えない
- 採点では、`opd` の sample が fail（37 点）、`opr` の sample が needs-work（92 点）である。原因を確かめ、直し方の案を出す

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに、次の 3 つのどれかに判定し、1〜2 文の理由を付けてある。
  - 確定してよい: 直しが要らないか、確定の後で直しても利用者が困らない。
  - 直してから確定: 直す場所（ファイルと行）と、直し方の案がある。
  - indie が決める: 選ぶことがある。選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表と、直すことの一覧がある。型の要点（何を書く型か、主な決まり）を、indie が確定を判断できるように型ごとに 2〜3 文で書いてある。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                                                                                   |
| --- | --------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | 対象の型 8 種と型の決まりの正本を全文読む                 | DEV  | done | rulebook 8、template 1、sample 16 の計 25 ファイル。recipe は 8 種とも無い                             |
| 2   | 前の採点の結果を読み、fail と needs-work の原因を確かめる | DEV  | done | 非推奨にした旧 sample 2 件の古い採点結果が残っていた。今の型の 25 ファイルはすべて pass                |
| 3   | 型ごとに判定し、指摘の箇所を読み直して確かめる            | DEV  | done | 確定してよい 3、直してから確定 1、indie が決める 4                                                     |
| 4   | 対応結果にまとめる                                        | DEV  | done | 個票のほかのファイルと `status` は変えていない。雛形の行（再現・テストの追加）は調査の作業に置き換えた |

## 5. 対応結果

### 5.1. 実施内容

specdojo-cli の日本語の型のフォルダにある対象 8 種のファイルを全文読み、完了条件の 5 つの確認を行った。以下、ファイルは `cli:docs/ja/specdojo/` の下の `rulebooks/`・`samples/`・`templates/` にあるファイル名で示し、行は 2026-12-28 時点の行番号で示す。

- 読んだファイル: rulebook 8、template 1（`opr-template.md`）、sample 16（`opd-index` 1、`opd` 3、`opr-index` 1、`opr` 7、`cop-index` 1、`cop` 1、`otp-index` 1、`otp` 1）。recipe は 8 種とも無い。
- 照らした正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]・[[specdojo:id-and-file-naming-standard]]。
- 参照の実在: 型が挙げるコマンド（`npm run lint:md`・`npm run lint:fm`）、schema（`docs/specdojo/schemas/v1/deliverable-frontmatter.schema.yaml`）、配置先（`docs/ja/product/090-operations/`）、Role code（`OPS`・`QE` など）、sample が引く要件の ID（`nfr-avl-002`・`nfr-mnt-001`・`nfr-mnt-002`・SC-04）は、どれも実在する。事実の誤りと、実在しない物への参照は見つからなかった。
- sample と rulebook の照合: 16 の sample は、対応する rulebook の必須の章・見出し・表の列を満たす。`opr` の sample 7 件は template の見出しと表の列にも合う。例外は「直すことの一覧」の 5 番の 1 件だけである。

### 5.2. 採点の fail と needs-work の原因

fail（37 点）と needs-work（92 点）は、今の型の採点ではない。非推奨にした旧 sample の採点結果が、project の採点結果のフォルダに残っているものである。

- 対象: `specdojo.opd-sample.yaml`（2026-11-21 採点）と `specdojo.opr-sample.yaml`（2026-12-15 採点）。どちらも `samples/opd-sample.md`・`samples/opr-sample.md` を指すが、このパスにファイルはもう無い。
- 旧 sample の今の姿: 単冊の旧 sample は `status: deprecated` の 3 行の案内に置き換えられ、`cli:docs/ja/specdojo/trash/` に移っている。`opd-rulebook.md` と `opr-rulebook.md` の `sample` の宣言にも入っていない。採点結果の `content_hash` は、trash の今のファイルの値と一致しない。
- 今の型の採点: 対象 8 種の 25 ファイルは、採点結果の `content_hash` が今のファイルと一致し、すべて pass（83〜99 点）である。
- `opr-sample` の major 2 件（復元の完了条件が分冊と食い違う）は、後継の sample で解消済みである。`opr-index-sample.md` の 96 行は分冊の完了条件を参照する形になり、`opr-backup-restore-sample.md` の 83 行が在庫の照合・権限の確認・記録の確認を完了条件に含む。

- 一覧に残る理由: project の型の成果物カタログ `dct-kata.yaml` に、`opd-sample`（739 行、`path` は trash のファイル）と `opr-sample`（782 行、`path` は今は無い `opr-sample.md`）の 2 件が残っている。`specdojo catalog validate` は `opr-sample` の文書が見つからないと警告する。

直し方の案は次のとおりで、案 1 と案 2 の両方を勧める。どちらも本項目では行っていない。

- 案 1: `dct-kata.yaml` から上の 2 件を削り、project の採点結果のフォルダから上の 2 ファイルを削除する。`grade` には対象の無い採点結果を片付けるコマンドが無いため、手で削除する。
- 案 2: `cli:docs/ja/specdojo/trash/` の `opd-sample.md` と `opr-sample.md` を削除する。cli の中でこの 2 つの ID を持つ文書は、trash の 2 ファイル自身だけである。英語版には対応するファイルが無い。project の過去の個票にはこの ID の記述が残るが、履歴のため直さない。
- 案 3（勧めない）: 残したまま、集計から `deprecated` の文書を除く仕組みを足す。確定の判断には要らない。

### 5.3. 型ごとの判定

次の表は、型ごとの判定と理由を示す。番号は「直すことの一覧」と「indie が決めること」の番号である。

| 型          | 判定           | 理由                                                                                                                                  |
| ----------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `opd-index` | 確定してよい   | 12 章と記述の基準が rulebook だけで決まり、sample が全章を満たす。直すことは無い                                                      |
| `opd`       | 確定してよい   | 対象を分冊だけに絞り、`opd-index` との分担が明確である。直すのは参照先の 1 行（一覧の 3 番）で、確定の後でも利用者は困らない          |
| `opr-index` | 確定してよい   | rulebook と sample に矛盾は無い。`opr-rulebook.md` との重なりは `opr` の側を直せば解ける（一覧の 1 番）                               |
| `opr`       | 直してから確定 | rulebook が `opr-index` も対象に含めたままで、`opr-index-rulebook.md` と、宣言する rulebook・見出し・ファイル名の決まりが食い違う     |
| `cop-index` | indie が決める | `cop` と同じ内容の章 3 つの見出しの表記が違う。必須の章の名前は確定の後に変えると利用者が困るため、そろえるかを先に決める（決める 1） |
| `cop`       | indie が決める | 上の見出しに加え、recipe と template の宣言が無く、型の決まりでは「必要だが未整備」の意味になる（決める 2）                           |
| `otp-index` | indie が決める | 最後の章の見出しが「関連ドキュメント（必須）」で、必須の印が見出しに残っている。確定の前に名前を決める（決める 1）                    |
| `otp`       | indie が決める | recipe と template の宣言が無い（決める 2）。ほかに直すのは 1 行（一覧の 5 番）で、確定の後でも利用者は困らない                       |

indie が決める 4 種は、決めることを除けば矛盾は無い。決めた内容を反映すれば確定できる。

### 5.4. 型の要点

- `opd-index`（運用方針・設計の全体構成）: 恒常運用の方針と統制の正本を書く型である。範囲、SLO・SLA・KPI、体制、監視、障害、変更管理、バックアップ、権限、定期運用、問い合わせ、関連導線の 12 章がすべて必須で、該当が無い章も残して理由を書く。目標は数値と測定期間で、担当は Role 名か窓口名で書き、手順は書かない。
- `opd`（運用方針・設計の分冊）: 1 つの運用ドメインについて、`opd-index` との差分（補足・具体化・例外）だけを書く型である。章は、概要、差分を持つ章（`opd-index` と同じ見出し）、関連導線の 3 種で、差分の無い章は置かない。各記述に差分の種類を示し、例外には理由を添える。
- `opr-index`（運用手順の全体構成）: 手順群の入口と、証跡・優先度・承認の共通規約、分冊しない章の手順を書く型である。点検、障害、アラート、バックアップ、バッチ、変更、アカウント、問い合わせ、証跡、関連導線など 12 章がすべて必須である。手順の表は「実施者・入力条件・操作・完了条件・証跡」を標準の列とする。
- `opr`（運用手順の分冊）: 1 つの作業領域の具体手順と個別の判断を書く型である。template が `opr-index` と同じ 12 章の骨組みを持ち、該当しない章も省かずに「なし」「`opr-index` 参照」「本書の範囲外」のどれかと理由を書く。手順を検証環境で模擬し、結果を証跡の章に残す受入確認を求める。
- `cop-index`（カットオーバー計画の全体）: 当日の切替を、本書と分冊だけで判断できる粒度で書く型である。タイムライン、チェックリスト、連絡系統、実施条件、GO/NO-GO、ロールバック、障害時判断、周知など 10 章がこの順で必須で、主な表は列まで決まっている。時刻は分単位で書き、判定の結果は本書に書かず登録簿へ転記する。
- `cop`（カットオーバー計画の対象別）: 対象が複数に分かれるときに、対象ごとの当日の手順を書く型である。章は `cop-index` と同じ 10 章で、判定の条件は照合の対象・閾値・証跡で書く。共通の方針は `cop-index`、成功条件は `mip-index` を正とし、再掲しない。
- `otp-index`（運用切替計画の共通）: 切替の後、運用が安定するまでの共通方針を書く型である。監視、バックアップ、権限移行、手順の変更点、窓口、障害対応、初期増員体制、旧システムの扱い、クローズ条件など 11 章がすべて必須である。値は閾値と期限で書き、仮置きと未合意に目印を付ける。
- `otp`（運用切替計画の対象別）: 対象ごとの監視・窓口・当番・手順の差分を書く型である。章は `otp-index` と同じ 11 章で、共通方針に従う項目は値を再掲せず、上書きするときだけ値と理由を書く。クローズ条件には判定値と測定方法を求める。

### 5.5. 直すことの一覧

次の表は、直す場所と直し方の案を示す。「時期」は、確定の前に直すものを「前」、確定の後でも利用者が困らないものを「後」とする。

| No  | 型          | 時期 | 直す場所                                                                                                        | 直し方の案                                                                                                                                                                                                                  |
| --- | ----------- | ---- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `opr`       | 前   | `opr-rulebook.md` の 23・27・38〜40・64・93〜97・157 行、`opr-template.md` の 20・97 行                         | 対象を `opr-<term>` だけにし、`opr-index` の記述基準は `opr-index-rulebook.md` を正本とすると 1 文で書く（`opd-rulebook.md` の 24 行と同じ形）。`opr-index` だけに当てはまる文（SSOT の明示、分冊が無い場合の書き方）を削る |
| 2   | `opr`       | 前   | `opr-rulebook.md` の 65〜67 行                                                                                  | ファイル名を「ID のローカル部と同名を推奨」に直し、日本語のファイル名は命名の標準の例外運用に従うと書く。`opr-index-rulebook.md` の 40 行は分冊のファイル名も同名を推奨しており、今は 2 つの rulebook で案内が違う          |
| 3   | `opd`       | 後   | `opd-rulebook.md` の 36 行                                                                                      | 「`opr-index` 等」の記述基準の正本を、`opr-index-rulebook.md` と `opr-rulebook.md` の 2 つにする                                                                                                                            |
| 4   | `cop-index` | 後   | `cop-index-sample.md` の 45・55・143 行                                                                         | 同じ題材の `cop-sample.md`（`cop-cutover-day`）と合わせる。143 行の「分冊: （本書のみ）」を分冊への導線に直し、最終棚卸と最初の販売の実施者を `cop-sample.md` の 48・58 行とそろえる                                        |
| 5   | `otp`       | 後   | `otp-rulebook.md` の 63 行                                                                                      | 「分冊が無い場合も `（本書のみ）` と書き空欄にしない」を削る。分冊そのものの型には当てはまらず、`otp-sample.md` の 133〜141 行もこの記述を持たない                                                                          |
| 6   | `opr`       | 後   | `opr-access-control-sample.md` の 166 行と、ほかの分冊の sample 6 件の同じ行（164・193・161・173・140・142 行） | 「移行・切替の計画は初期リリースで扱わない」を「本書の手順は移行・切替の計画を参照しない」に直す。同じ題材に `mip-index`・`cop`・`otp` の sample があり、`otp-index-sample.md` の 109 行は `opr-index` へ引き継ぐと書く     |

1 番の根拠は次のとおりである。`opr-rulebook.md` は 23 行で `opr-index` も対象とし、77 行で成果物の `rulebook` に自分の ID を求める。`opr-index-rulebook.md` は 50 行で `opr-index` の `rulebook` に自分の ID を求める。見出しも、template は「概要」「日次・週次・月次点検手順」、`opr-index-rulebook.md` の 58・60 行は「概要（index）」「日次/週次/月次点検手順」で違う。`opr-index` を初めて書く人は、どちらの rulebook を宣言し、どちらの見出しで書くかを決められない。

英語版（`cli:docs/en/specdojo/`）に同じファイルがあるため、直すときは英語版も合わせる。

### 5.6. indie が決めること

1. 入口の型と分冊の型で、同じ内容の章の見出しをそろえるか。必須の章の名前は、確定の後に変えると利用者の成果物の見出しがすべて合わなくなる。
   - 食い違い: `cop-index-rulebook.md` の 62・66・67 行は「担当者、連絡系統」「障害時判断、エスカレーション」「周知（ユーザ通知、停止告知）」、`cop-rulebook.md` の 60・64・65 行は「担当者/連絡系統」「障害時判断・エスカレーション」「周知（ユーザ通知/停止告知）」。`otp-index-rulebook.md` の 78 行は「関連ドキュメント（必須）」、`otp-rulebook.md` の 63 行は「関連ドキュメント」。`opr-index` は括弧の補足が付く長い見出し、`opr` は template の短い見出しである。
   - 選択肢: A は `cop` と `otp` をそろえ、`opr` はそのままにする。B は 3 組ともそろえる。C はどれも変えない。
   - お勧め: A。`cop-index` を `cop` の表記に、`otp-index` を「関連ドキュメント」に直す。rulebook と sample の見出しと、本文での章の参照（`cop-index-sample.md` の 68・99 行など）を直すだけで済む。`opr` は、入口の見出しの補足が章の中身の手がかりになっており、分冊は template が正本のため、変えない。
2. `opr`・`cop`・`otp` の rulebook の、recipe と template の宣言をどうするか。型の決まりでは、項目の省略は「必要だが未整備」を表す。
   - 今の状態: `opr-rulebook.md` は recipe の宣言が無い。`cop-rulebook.md` と `otp-rulebook.md` は recipe と template の宣言が無い。入口の型と `opd` は、どちらも `not-needed` と宣言している。
   - 選択肢: A は `not-needed` と宣言する。B は確定の前に recipe や template を整備する。C は省略のまま確定する。
   - お勧め: A。3 種とも、章・表の列・良い例と悪い例が rulebook にあり、sample もそろっている。後から template を足して宣言を ID に変えても、利用者の成果物は変わらない。C は「未整備のまま確定」となり、宣言の意味と合わない。

### 5.7. 残課題

- 本項目は調べるだけで、型のファイルと採点結果は変えていない。直すこと・決めることの反映と、古い採点結果の片付けは、別の項目で行う。
- 見出しや宣言を直した型は、採点結果の `content_hash` が変わる。確定の前に、変えたファイルだけ採点し直すかを決める必要がある。

## 6. 関連ドキュメント

- [[specdojo:opd-index-rulebook]]・[[specdojo:opd-rulebook]]・[[specdojo:opr-index-rulebook]]・[[specdojo:opr-rulebook]]・[[specdojo:opr-template]]: 運用の型 4 種の正本。
- [[specdojo:cop-index-rulebook]]・[[specdojo:cop-rulebook]]・[[specdojo:otp-index-rulebook]]・[[specdojo:otp-rulebook]]: 運用テスト（切替）の型 4 種の正本。
- [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]・[[specdojo:id-and-file-naming-standard]]: 判定の根拠にした型の決まり。
- `docs/ja/projects/prj-0001/execution/grade/results/cli/`: 前の採点の結果。読むだけで、変えていない。
