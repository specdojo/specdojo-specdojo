---
specdojo:
  id: prj-0001:pjr-5425-orchestrator-reads-inbox
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T10:44:39Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-9C2B
  depends_on:
    - PJR-ERGC
---

# PJR-5425 オーケストレーターがセッションの始めと作業の区切りに受信箱を読む

## 1. 概要

9C2B の B（受信箱）は H9JD で作ったが、受け手が気づく手段は仕分けの routine（`orchestrator inbox-triage`）だけで、prj-0001 では有効にしていない。利用者の判断で routine は使わず、オーケストレーターが動くとき（セッションの始めと作業の区切り）に受信箱を読む形にする。そのために、セッションの始めに流す `doctor` が受信箱の件数を出し、オーケストレーターの本文と登録簿運用ガイドにその読み方を書く。

## 2. 入力

- 利用者の判断（2026-12-13、indie）: 仕分けの routine は要らない。オーケストレーターが動くときに受信箱を読めばよい。仕分けで許すのは question・handoff の起票と優先度の案だけで、実行の判断はセッションで行うため
- H9JD で作った register triage・orchestrator inbox-triage・routine の雛形 rtn-orchestrator-inbox-triage は消さずに残し、人がしばらく開かない project 向けの任意のものとして位置づける
- 長いセッション（何日も続くもの）で途中に届いた項目を見落とさないよう、作業の区切り（項目の close、run の終わりなど）にも受信箱の件数を見る。ERGC と同じく 0.18.0 に入れる

## 3. 完了条件

- `npx specdojo doctor` が、設定の各 project の受信箱（`generated/pjr-inbox.md` と同じ判定）に項目があるとき、project ごとに 1 行の注意（`notice` の行と同じ形。例: `[!!] inbox <project-id>`、件数と、受信箱の一覧のパスまたは読むためのコマンドの案内）を出す。0 件の project の行は出さない。
- 受信箱の件数を数える処理は、`register build` が受信箱の一覧を作る判定と同じ関数を使い、判定を二重に持たない。
- 単体テストで、受信箱に項目がある・無い・仕分け済み（`triage` event あり）の 3 つの場合の `doctor` の出力を確かめている。
- 登録簿運用ガイドの「よその project から来た項目を仕分ける（受信箱）」の節が、受け手のオーケストレーターがセッションの始めと作業の区切りに受信箱を読むことを主な経路として書き、仕分けの routine（`rtn-orchestrator-inbox-triage`）を人がしばらく開かない project 向けの任意のものとして位置づけ直している。コマンドリファレンスの `doctor` の説明に受信箱の行が足されている。
- オーケストレーターの本文（`.agents/specdojo-orchestrator.agent.md`）の「セッションの始めと終わり」に足す文の案（セッションの始めに受信箱を読む、作業の区切りにも件数を見る、読んだ項目は優先度を決めて着手・question の起票・却下のどれかにする）が、個票の対応結果と報告の `handoff` に書かれている。本文と各環境のラッパーは保護された設定を含むため executor は変えず、反映はオーケストレーターが利用者の承認のもと feature ブランチで行う。
- 親の検証（`npm test` を含む）が通る。
- `CHANGELOG.md` の未リリースの節に変更が足されている。

## 4. 作業内容

1. `src/doctor/doctor.ts` の `noticeDoctorChecks` と、`src/register/inbox.ts` の受信箱の判定を読み、受信箱の件数を数える処理を判定の関数から呼べる形にする。
2. `doctor` に受信箱の行を足し、単体テストを書く。
3. 登録簿運用ガイドとコマンドリファレンスを直し、`CHANGELOG.md` に足す。
4. オーケストレーターの本文に足す文の案を、対応結果と `handoff` に書く。

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
