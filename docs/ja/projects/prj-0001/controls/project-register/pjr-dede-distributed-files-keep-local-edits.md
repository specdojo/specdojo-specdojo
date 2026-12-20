---
specdojo:
  id: prj-0001:pjr-dede-distributed-files-keep-local-edits
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T07:05:45Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T07:45:49Z"
  conclusion: 残すと決めた配布ファイルの手直しを理由付きで記録し、doctor と update が数えないようにした。prj-0001 は 9 件を原本にそろえ、2 件を記録した。
  derived_from:
    - prj-0002:PJR-MCWT
---

# PJR-DEDE 意図して残した配布ファイルの違いを記録できず、doctor が原本との違いを出し続ける

## 1. 課題内容

update --files-only・doctor は、利用者が理由をもって残した手直し（共有の settings・opencode の agent など）を、古い写しと同じく原本との違いとして示し続ける。意図して残したことを記録し、本当に古い写しだけを知らせる手段がほしい。

## 2. 入力

- 現象（prj-0002、0.19.0、2026-12-20）: 配ったファイルを 0.19.0 の原本に揃えたあと（prj-0002 の 9622bed79）、doctor が『[!!] distributed files 8 file(s) differ from specdojo 0.19.0 (0 unchanged since distributed, 0 edited locally, 8 of unknown origin)』を出し続ける。中身は prj-0001 と共有する手直しとして残すと決めた .specdojo/claude/settings.edit・report・review.json と .opencode/agents/ の executor・reporter・review-executor、および足さないと決めた settings.orchestrator.json と copilot の snippet 2 つ。
- 困ること: 意図して残したものと本当に古くなった写しが同じ表示に混ざり、次の版で原本が変わっても気づきにくい。prj-0001 でも同じ表示になるはず（共有の手直しは同じ）。
- 望む形の例（prj-0001 で決める）: (a) update --files-only で写しごとに『手元の版を残す』を選ぶと distributed-files.json にその時の手元の hash と版を記録し、以後は原本か手元の版が変わったときだけ知らせる、(b) 『足さない』と決めた新しいファイルも記録して not in this repository を出さない。
- 担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: prj-0002 からの issue。prj-0001 の doctor でも同じ表示（9 files differ、うち 8 は出どころ不明）が出ている。受け付けて着手する。担当 DEV・期限 2026-12-24（indie）。

## 3. 影響範囲

| 観点         | 影響                                                      |
| ------------ | --------------------------------------------------------- |
| スコープ     | CLI の配布ファイル記録、更新・診断、コマンドリファレンス  |
| スケジュール | 実装と文書の更新を本 run で実施。統合後の実環境確認は後続 |
| コスト       | 外部サービス・課金を要する変更なし                        |
| 品質         | 意図した差分を抑制し、原本・手元の変更を再通知する        |
| 関係者       | DEV、統合後の確認を行うオーケストレーター、承認者 indie   |

## 4. 対応方針

- 利用者が理由をもって残した配布ファイルの手直しを `.specdojo/distributed-files.json` に記録できるようにする。記録には、残した時点の手元の中身の hash、そのときの原本の hash、specdojo の版、理由（短い文）を持たせる。記録の操作は specdojo のコマンドで行い（`update --files-only` の選択か、専用のサブコマンドかは実装で決めて理由を個票の対応結果に書く）、手で JSON を書かせない。
- 「足さない」と決めた新しい配布ファイルも、同じ記録に理由付きで残せるようにする。
- `doctor` と `update --files-only` は、残すと記録したファイルを「原本と違う」として数えない。次のどちらかのときだけ知らせる: 原本の中身が記録の時点から変わった（新しい版で原本が変わった）、または手元の中身が記録の hash から変わった。足さないと記録したファイルは「not in this repository」として出さず、原本が変わったときだけ知らせる。知らせの文に、記録した理由と見直し方を添える。
- 記録の書式の変更は、今の `version: 1` の記録を読めるまま足す（後方互換）。古い版の CLI が新しい記録を読んで壊れないことも確かめる。書式を変えるなら、コマンドリファレンスの「約束ごとの一覧」で `distributed-files.json` の扱いを確かめ、要れば行を足す。
- テスト: 残す記録・足さない記録・原本が変わったとき・手元が変わったとき・古い記録の読み込みを、単体テストで確かめる。cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通し、`npm test` は親の検証で通す。
- 文書: `doctor` と `update` の説明（コマンドリファレンスの導入と設定の群など）に、残す・足さないの記録の仕方と、知らせが出る条件を短く書く。
- 確かめ: 統合の後にオーケストレーターが、prj-0001 の手元の 8 件（共有の claude の settings 3 つ、opencode の agent 3 つ、settings.orchestrator.json、copilot の snippet）を新しいコマンドで記録し、`doctor` の distributed files の表示が消えることを確かめる。この記録の反映（保護された設定の隣のファイルを変える）は indie の承認のもとで行う。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 5. 対応結果

### 完了条件と実施内容

対応方針を完了条件とし、実装・文書・回帰テストを追加した。実環境への判断記録は統合後の承認を伴う確認として分ける。

| 作業                                 | 状態 | 実績・確認                                                                                                                                                                                                     |
| ------------------------------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 理由付きの「残す／追加しない」の操作 | done | `update --files-only` の対話に `k` を追加。空の理由は再入力する。既存の差分確認の流れで判断できるため専用サブコマンドは増やさなかった                                                                          |
| 記録と再通知                         | done | `version: 1` の任意キー `retained` に手元・原本の hash、版、理由を保存。原本と手元が同じ間は候補から除き、変更時には理由と見直し方を表示する。見直し対象は自動適用しない                                       |
| 後方互換                             | done | 旧来の `files` を維持。実際のインストール済み 0.19.0 の読み込み関数で、追加キーがあっても従来の記録を同じ内容で読めることを確認した                                                                            |
| 回帰テスト                           | done | 手直し・未追加の記録、原本変更、手元変更（削除・追加含む）、生成ファイル、再記録、適用による解除、dry-run、空の理由、不正な記録、旧記録を対象に追加。単体テスト・型検査・lint の実行は親 runner の検証に委ねる |
| 文書                                 | done | doctor・update の手順、再通知条件、保存項目と旧版の制限、約束ごとの一覧を更新                                                                                                                                  |
| 統合後の prj-0001 での確認           | open | executor では保護された設定の隣の記録を変更しない。統合後、indie の承認のもとでオーケストレーターが対象を照合して理由付きで記録し、doctor の表示が消えることを確認する                                         |

### 確認結果と制約

Prettier と変更文書の markdownlint、カタログ検証は成功した。カタログ検証では設定上の別リポジトリ参照先に文書が見つからない警告が出たが、終了コードは 0。親 runner は CLI の型検査・lint・単体テストなどを実施し、結果を evidence に追記する。

旧版 CLI は判断を無視して差分を表示し、記録を書き直すと `retained` を失う場合がある。この制約をコマンドリファレンスに明記した。対応版の配布処理は無関係の判断を保ち、`update --files-only` で明示的に原本を適用したファイルの判断を解除する。

### CHANGELOG に書く事項

- 区分: Added
- 文案: `update --files-only` で配布ファイルの手直しや未追加を理由付きで記録できるようにした。doctor と update は原本または手元が変わったときだけ、理由と見直し方を知らせる。

### 申し送り

統合後、prj-0001 の共有 settings・agent・未追加ファイルについて対象パスと件数を実物で照合し、indie の承認のもとで新しい対話の `k` と理由を記録して doctor を確認する。実装段階では利用リポジトリの判断記録を変更していない。

オーケストレーターの確かめと反映（2026-12-20）: cli の develop に取り込み、ブランチで typecheck と足したテスト 23 件が通った。indie の判断で、prj-0001 は配った写しをできるだけ原本にそろえ、理由のある差だけを残すことにした。9 件（claude の review・report・orchestrator の設定、copilot の snippet 2 つ、opencode の agent 3 つ、checks の workflow）を原本にそろえ（feature/prj-0001/align-distributed-files）、settings.edit の npm --prefix の許可と opencode.json のローカル LLM の設定の 2 件を、indie が update --files-only の k で残すと記録した（理由の欄は k と入力されたため、オーケストレーターが reason の文字列だけを直した。feature/prj-0001/retain-distributed-files）。doctor と update --files-only の一覧から 2 件が消えた（残る 1 件は cli の develop で直した onboarding の skill で、次の版の update で入る）。気づいた点: 記録した理由を後から直すコマンドが無い。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|導入と設定]] の「配った写しの記録」
- [[specdojo:command-reference|コマンドリファレンス]] の「約束ごとの一覧」
