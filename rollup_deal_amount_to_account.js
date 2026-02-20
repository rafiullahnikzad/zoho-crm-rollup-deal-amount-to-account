// ============================================================
// ZOHO CRM — DELUGE SCRIPT
// Title   : Roll Up Deal Amount to Parent Account
// Trigger : Workflow Rule → On Edit (Deals module) — Stage = Closed Won
// Author  : Rafiullah Nikzad | CloudZ Technologies
// ============================================================
//
// PROBLEM THIS SOLVES:
// Businesses want to see total revenue from a customer (Account)
// at a glance. By default, CRM doesn't sum up all won deal
// amounts onto the Account record — users have to run reports.
//
// SOLUTION:
// Every time a Deal is marked Closed Won, this script sums all
// Closed Won deals for that Account and writes the total into
// a custom field "Total_Revenue__c" on the Account record.
//
// PREREQUISITE:
// Create a Currency custom field on Accounts module:
//   Field Label : Total Revenue
//   API Name    : Total_Revenue__c
// ============================================================

void rollUpDealAmountToAccount(string deal_id)
{
    // ── Step 1: Get the deal and its parent account ────────
    deal = zoho.crm.getRecordById("Deals", deal_id.toLong());
    accountId = deal.get("Account_Name").get("id");

    if (accountId == null || accountId == "")
    {
        info "No account linked to this deal. Skipping.";
        return;
    }

    // ── Step 2: Search all Closed Won deals for this account
    searchCriteria = "(Account_Name:equals:" + accountId + ")AND(Stage:equals:Closed Won)";
    wonDeals = zoho.crm.searchRecords("Deals", searchCriteria, 1, 200);

    // ── Step 3: Sum up all deal amounts ───────────────────
    totalRevenue = 0.0;
    for each wonDeal in wonDeals
    {
        dealAmount = wonDeal.get("Amount");
        if (dealAmount != null)
        {
            totalRevenue = totalRevenue + dealAmount.toDecimal();
        }
    }

    // ── Step 4: Update the Account with total revenue ─────
    updateData = map();
    updateData.put("Total_Revenue__c", totalRevenue);

    response = zoho.crm.updateRecord("Accounts", accountId.toLong(), updateData);
    info "Account " + accountId + " Total Revenue updated to: " + totalRevenue;
    info "Response: " + response;
}
