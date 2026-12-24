---
specdojo:
  id: prj-0001:pjr-10a1-evidence-exclude-generated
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
  registered_at: "2026-12-24T13:19:11Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T16:35:46Z"
  conclusion: 設定 evidence.exclude で、根拠のハッシュと trace touched から生成物の置き場を除ける。設定しなければ変わらない
  derived_from:
    - PJR-FJVR
  commit_type: feat
  commit_scope: trace
---

# PJR-10A1 根拠のハッシュから生成物の置き場を除く設定を足す

## 1. 概要

根拠に大きなディレクトリを指すと dist などの生成物まで読むため、利用者が除く置き場を設定できるようにする

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-FJVR No 20 の案 B: 除く設定を足す。常に除く案 C は、記録済みの baseline のハッシュが一斉に変わるため採らない

## 3. 完了条件

- 根拠（evidence）にディレクトリを指したときのハッシュの計算（`cli:src/shared/evidence-hash.ts`）と、`trace touched` の対象から、利用者が決めた生成物の置き場（`dist` など）を除く設定がある。
- 設定を書かないときは、今までと同じハッシュになる。記録済みの baseline が一斉に変わらないことを、同じ入力の前後のハッシュを比べるテストで確かめている。
- `dist` などを既定で除くことはしない。今も常に除いている `node_modules`・`.git`・`generated` の扱いは変えない。
- 設定を足した・変えたときに、対象の根拠のハッシュが変わることと、baseline の取り直し方が、設定リファレンスと trace の説明に書いてある。
- 根拠がファイルを直接指すときは、除く置き場の中にあっても除かない。
- 設定のキーの名前・置く場所・書き方（パスか glob か）は既存の設定の形に合わせて決め、理由を対応結果に書く。schema と設定の検証（誤ったキーや型のエラー）もそろえる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                         |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | project ごとの `evidence.exclude` に、パスで書く形と決めた   |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | テストを先に足し、実装・schema・日英のリファレンスをそろえた |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテスト・lint・型検査は親の検証で確かめる               |

## 5. 対応結果

`projects.<project-id>.evidence.exclude` に書いた置き場を、ディレクトリの根拠のハッシュ（grade・`trace stale`・`trace confirm`）と `trace touched` の対象から除くようにした。書かなければハッシュは今までと同じで、`node_modules`・`.git`・`generated` を常に除く扱いも変えていない。

```json
{ "evidence": { "exclude": ["dist", "cli:packages/ui/dist"] } }
```

### 5.1. 設定の形と理由

- 置く場所: `evidence_refs` を持つカタログと baseline が project の単位のため、project の下に置いた。`sync`・`coordinator` と同じくオブジェクトにし、その中の知らないキーをエラーにする。`evidence` というキー自体の書き誤りは、ほかの project のキーと同じくエラーにならない。
- 書き方: `evidence_refs[].path` と同じパス（`<repo>:<path>` を含む）にした。設定のほかの置き場もパスで書き、glob の形は無い。`*`・`?` は、効かないまま残らないようエラーにする。
- 根拠が除く置き場そのものや、その中のファイル・ディレクトリを直接指すときは除かない。カタログで名指しした根拠を「無い」扱いにしないため。
- `--project` を付けない grade も、`trace` と同じ選び方の 1 つの project の設定を使う。grade が記録するハッシュと `trace stale` が比べるハッシュをそろえるため。
- ローカル設定には書けない。PC ごとにハッシュが変わるのを防ぐため。

### 5.2. 変更したファイル

- 実装: `cli:src/shared/evidence-exclude.ts`（新規）、`cli:src/shared/evidence-hash.ts`、`cli:src/shared/evidence-baseline.ts`、`cli:src/shared/repo-resolver.ts`、`cli:src/shared/specdojo-config.ts`、`cli:src/trace/touched.ts`
- schema: `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`
- 文書: 設定リファレンスに「`evidence` のキー」を足し、成果物と計画のコマンドリファレンスの trace の説明に、除き方と baseline の取り直し方を足した。どちらも英語版の同じ箇所を訳し直し、`translated_from` を更新した。
- テスト: `cli:tests/src/shared/evidence-exclude.test.ts`（新規）、`cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`

### 5.3. 検証

- 直す前に新しいテストを流し、`dist` を除く動き・`trace touched`・設定の検証のテストが落ちることを確かめた。直した後は 24 件すべて通った。
- 直す前のコードで取ったハッシュをテストに固定し、設定なし・空の配列のどちらでも、直した後に同じハッシュになることを確かめた。
- 根拠のハッシュ・trace・設定・リポジトリの解決・設定の schema の既存テストは通った。
- `index stale-translations` は古い翻訳 0 件。

### 5.4. CHANGELOG に書く事項

- 追加: 設定 `projects.<project-id>.evidence.exclude` で、ディレクトリを指す根拠（`evidence_refs`）のハッシュと `trace touched` の対象から、`dist` などの生成物の置き場を除けるようにしました。設定しなければ、記録済みの baseline のハッシュは変わりません。設定を足す・変えると、除く範囲が変わった根拠の文書は `trace stale` に出るため、`trace confirm` で baseline を取り直してください。

### 5.5. 申し送り

- `.specdojo/` の設定の変更は不要。prj-0001 のカタログでディレクトリを指す根拠は `cli:src/register` と `cli:packages/docs-site/.vitepress/theme` で、除くべき生成物の置き場を含まない。
- 今回の範囲外で見つけた既存の問題: プロジェクトリポジトリ側の根拠を `lib/` のように末尾の `/` 付きで書くと、`trace touched` がその配下の変更を警告しない（`trace stale` は正しく比べる）。直すなら別の項目に起票する。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 20、[[prj-0001:pjr-6j3d-audit-rest-grade]] の案 B
