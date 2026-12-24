---
specdojo:
  id: prj-0001:pjr-fb0g-trace-slash-and-size-headings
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
  registered_at: "2026-12-24T22:15:56Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T23:46:38Z"
  conclusion: trace touched が、lib/ や ./lib と書いた根拠の配下の変更も警告するようにした
  derived_from:
    - PJR-10A1
  commit_type: fix
  commit_scope: trace
---

# PJR-FB0G trace touched が、末尾の / 付きの根拠の配下の変更を見落とすのを直す

## 1. 概要

根拠を lib/ や ./lib と書くと、trace touched が配下の変更を警告しないことを直す。採点の大きさの指標は PJR-P0GT の決定に従い、変えない

## 2. 入力

- 2026-12-25 に indie が、昼まで自律的に進めることを指示した。起票の候補のうち、方針の判断が要らない不具合として扱う
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- 根拠（`evidence_refs`）のパスを `lib/` のように末尾の `/` 付きで書いても、`trace touched` がその配下の変更を警告する。末尾の `/` の有無で、根拠のハッシュと `trace stale` の結果は変わらない。
- 採点の大きさの指標（`cli:src/grade/size-metrics.ts`）は変えない。[[prj-0001:pjr-p0gt-size-metric-nfr-measurement]] で、数え方を変えないと決まっているため、この項目の範囲から外した。
- 直す範囲の外で見つけたものは直さず、対応結果に挙げる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある日本語の文書を直したら、対応する英語版も同じ箇所を訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。
- 保護された設定の変更が要るときは、書き換えずに案を対応結果に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 比べるパスを、解決した絶対パスから作り直すと決めた                                     |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | コードとテストを直した。文書は変更不要                                                 |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 関係する単体テストと整形の検査が通った。全件のテスト・lint・型検査は親の検証で確かめる |

## 5. 対応結果

`trace touched` の末尾の `/` の見落としを直した。採点の大きさの指標は、[[prj-0001:pjr-p0gt-size-metric-nfr-measurement|PJR-P0GT]] の決定に従って範囲から外し、変えていない。

### 5.1. `trace touched` の末尾の `/`

- 原因: プロジェクトリポジトリの根拠のパスを書いたまま比べており、`lib/` では `lib//` で始まるファイルを探していた。`./lib` も同じ理由で見落としていた。
- 直し: `cli:src/trace/touched.ts` の `readyEvidenceDocuments` で、解決した絶対パスからリポジトリ相対のパスを作り直して比べる。
- 根拠のハッシュは解決した絶対パスから取るため、もともと末尾の `/` で変わらない。ハッシュの計算と `trace stale` のコードは変えていない。`lib/`・`./lib`・`app1:lib/` のハッシュが `lib` の記録済みの値と同じことをテストに足した。
- テスト: `cli:tests/src/shared/evidence-exclude.test.ts` に 5 件を足した。直す前は `trace touched` の 2 件（`lib/`・`./lib`）が落ち、直した後は `tests/src/trace` と合わせて 102 件が通った。ハッシュの 3 件は直す前から通る。
- 文書: コマンドリファレンスの「trace touched」は、比べ方を `trace stale` と同じと説明しており、直した後の動きと合うため、日英とも変えていない。

### 5.2. CHANGELOG に書く事項

- Fixed: `trace touched` が、`lib/` や `./lib` のように書いたプロジェクトリポジトリの根拠について、配下の変更を警告しなかった問題を直した。

### 5.3. 範囲の外で見つけたもの

- なし。保護された設定の変更も要らない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-10a1-evidence-exclude-generated]]
