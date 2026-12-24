// Yazılardaki teknik şemaların altında duran tek cümle: çizimden çıkan karar (lib/govde.ts ekler)
export const SEMALAR: Record<string, [string, string]> = {
  'perde-kalip': ['Kapının iki yüzden düşülen alanı kadar söve kalıbı da ölçüye girer; burada 1,62 m² eklenir.', 'The opening is deducted from both faces, but its reveals still need formwork: here they add 1.62 m².'],
  'guvence-egrisi': ['Karar: teminatı, kesintiyi ve belge listesini imzadan önce sözleşmeye yazın; bitime on gün kala yazdırmak için elinizde güvence kalmaz.', 'Decision: write the bond, retention and document list into the subcontract before signing; ten days from the finish there is nothing left to hold.'],
  vakalar: ['Karar: her vaka için kontrolü sözleşme aşamasında koyun; üç sorunun da kök nedeni işten önce yazılmamış bir madde.', 'Decision: set each control at contract stage; all three problems start with a clause nobody wrote before work began.'],
  'hakedis-akisi': ['Karar: ücret ve SGK belgesi tamamlanmadan 4. adıma, yani kesinti ve onaya geçmeyin.', 'Decision: do not move to step 4, deductions and approval, until the wage and social security records are complete.'],
  'yaptirim-merdiveni': ['Karar: her adıma bir önceki adımın yazılı kaydıyla geçin; atladığınız adımın gerekçesini de yazın.', 'Decision: move up a step only with the written record of the one before, and note the reason for any step you skip.'],
  'test-siniri': ['Karar: testten önce hangi sınırın ölçüleceğini yazın; aynı gün A kuralıyla %90, B kuralıyla %75 çıkıyor.', 'Decision: agree which boundary is measured before the test; the same day gives 90% under rule A and 75% under rule B.'],
  'envanter-akisi': ['Karar: belgesi olmayan hareketi miktara işlemeyin; her fark, malzemenin kimde olduğunu gösterir.', 'Decision: do not record a movement without its document; each difference shows who holds the material.'],
  'palet-izi': ['Karar: kayıp paleti ararken zincirdeki ilk eksik kayıttan başlayın, son görünen yerden değil.', 'Decision: when a pallet goes missing, start from the first missing record in the chain, not the last place it was seen.'],
};
