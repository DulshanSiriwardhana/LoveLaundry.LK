# API route index

> Generated from the six service-based FastAPI OpenAPI schemas using placeholder secrets and a local-only DB URI. No application lifespan, database writes, or external requests were run.
> This lists HTTP methods and paths, not proof of authorization. OpenAPI bearer requirements do not expose custom role/capability rules; review each route dependency in its service source.

## Summary

| Service | Paths | HTTP operations |
|---|---:|---:|
| `bill-service` | 228 | 257 |
| `user-service` | 60 | 81 |
| `laundry-management` | 82 | 126 |
| `quotation-service` | 21 | 26 |
| `worker-service` | 9 | 15 |
| `love-ai` | 9 | 9 |

## Routes

### bill-service

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/adjustments` | adjustments | `list_adjustments_adjustments_get` | Bearer |
| `POST` | `/adjustments` | adjustments | `create_adjustment_route_adjustments_post` | Bearer |
| `POST` | `/adjustments/{adjustment_id}/approve` | adjustments | `approve_adjustment_adjustments__adjustment_id__approve_post` | Bearer |
| `POST` | `/adjustments/{adjustment_id}/reject` | adjustments | `reject_adjustment_adjustments__adjustment_id__reject_post` | Bearer |
| `GET` | `/admin/database/status` | admin-database | `database_status_admin_database_status_get` | Bearer |
| `POST` | `/admin/database/sync-local` | admin-database | `sync_local_admin_database_sync_local_post` | Bearer |
| `GET` | `/admin/database/sync-logs` | admin-database | `sync_logs_admin_database_sync_logs_get` | Bearer |
| `POST` | `/admin/database/sync-secondary` | admin-database | `sync_secondary_admin_database_sync_secondary_post` | Bearer |
| `GET` | `/audit-logs` | dashboard | `get_audit_logs_audit_logs_get` | Bearer |
| `GET` | `/balances/client` | dashboard | `get_client_balances_balances_client_get` | Bearer |
| `GET` | `/bills` | bills | `list_bills_bills_get` | Bearer |
| `POST` | `/bills` | bills | `create_bill_bills_post` | Bearer |
| `GET` | `/bills/payments` | bills | `list_all_payments_bills_payments_get` | Bearer |
| `POST` | `/bills/payments/{payment_id}/reverse` | bills | `reverse_payment_bills_payments__payment_id__reverse_post` | Bearer |
| `GET` | `/bills/unbilled-gatepasses` | bills | `get_unbilled_gatepasses_bills_unbilled_gatepasses_get` | Bearer |
| `DELETE` | `/bills/{bill_id}` | bills | `delete_bill_bills__bill_id__delete` | Bearer |
| `GET` | `/bills/{bill_id}` | bills | `get_bill_bills__bill_id__get` | Bearer |
| `PATCH` | `/bills/{bill_id}` | bills | `edit_bill_bills__bill_id__patch` | Bearer |
| `GET` | `/bills/{bill_id}/payments` | bills | `list_payments_for_bill_bills__bill_id__payments_get` | Bearer |
| `POST` | `/bills/{bill_id}/payments` | bills | `create_payment_bills__bill_id__payments_post` | Bearer |
| `GET` | `/bills/{bill_id}/print-data` | bills | `print_bill_data_bills__bill_id__print_data_get` | Bearer |
| `PATCH` | `/bills/{bill_id}/status` | bills | `update_bill_status_bills__bill_id__status_patch` | Bearer |
| `GET` | `/client-portal/bills` | client-portal | `portal_bills_client_portal_bills_get` | Bearer |
| `GET` | `/client-portal/bills/{bill_id}` | client-portal | `portal_bill_detail_client_portal_bills__bill_id__get` | Bearer |
| `GET` | `/client-portal/deliveries` | client-portal | `portal_deliveries_client_portal_deliveries_get` | Bearer |
| `GET` | `/client-portal/gate-passes` | client-portal | `portal_gate_passes_client_portal_gate_passes_get` | Bearer |
| `GET` | `/client-portal/linens` | client-portal | `list_hotel_linens_client_portal_linens_get` | Bearer |
| `GET` | `/client-portal/linens/{linen_code}` | client-portal | `get_hotel_linen_client_portal_linens__linen_code__get` | Bearer |
| `GET` | `/client-portal/linens/{linen_code}/events` | client-portal | `list_hotel_linen_events_client_portal_linens__linen_code__events_get` | Bearer |
| `POST` | `/client-portal/linens/{linen_code}/scan` | client-portal | `scan_hotel_linen_client_portal_linens__linen_code__scan_post` | Bearer |
| `GET` | `/client-portal/shop/bills` | client-portal | `shop_bills_client_portal_shop_bills_get` | Bearer |
| `GET` | `/client-portal/shop/bills/{bill_id}` | client-portal | `get_shop_bill_client_portal_shop_bills__bill_id__get` | Bearer |
| `GET` | `/client-portal/shop/orders` | client-portal | `list_shop_orders_client_portal_shop_orders_get` | Bearer |
| `POST` | `/client-portal/shop/orders` | client-portal | `create_shop_order_client_portal_shop_orders_post` | Bearer |
| `GET` | `/client-portal/shop/orders/{order_id}` | client-portal | `get_shop_order_client_portal_shop_orders__order_id__get` | Bearer |
| `GET` | `/client-portal/shop/summary` | client-portal | `shop_summary_client_portal_shop_summary_get` | Bearer |
| `GET` | `/client-portal/summary` | client-portal | `portal_summary_client_portal_summary_get` | Bearer |
| `GET` | `/dashboard/client-summary` | dashboard | `get_client_summary_dashboard_client_summary_get` | Bearer |
| `GET` | `/dashboard/linen-flow` | dashboard | `get_linen_flow_dashboard_linen_flow_get` | Bearer |
| `GET` | `/dashboard/outstanding-aging` | dashboard | `outstanding_aging_dashboard_outstanding_aging_get` | Bearer |
| `GET` | `/dashboard/recent-activity` | dashboard | `recent_activity_dashboard_recent_activity_get` | Bearer |
| `GET` | `/dashboard/summary` | dashboard | `get_dashboard_summary_dashboard_summary_get` | Bearer |
| `GET` | `/dashboard/today-deliveries` | dashboard | `today_deliveries_dashboard_today_deliveries_get` | Bearer |
| `GET` | `/dashboard/yearly-trend` | dashboard | `yearly_trend_dashboard_yearly_trend_get` | Bearer |
| `GET` | `/day-close` | day-close | `get_day_close_day_close_get` | Bearer |
| `POST` | `/day-close` | day-close | `close_day_day_close_post` | Bearer |
| `GET` | `/day-money` | day-money | `day_money_day_money_get` | Bearer |
| `GET` | `/deliveries` | deliveries | `list_deliveries_deliveries_get` | Bearer |
| `POST` | `/deliveries` | deliveries | `create_delivery_deliveries_post` | Bearer |
| `GET` | `/deliveries/available` | deliveries | `available_quantities_deliveries_available_get` | Bearer |
| `GET` | `/deliveries/pending-gatepasses` | deliveries | `pending_gatepasses_deliveries_pending_gatepasses_get` | Bearer |
| `GET` | `/deliveries/{delivery_id}` | deliveries | `get_delivery_deliveries__delivery_id__get` | Bearer |
| `POST` | `/deliveries/{delivery_id}/activate` | deliveries | `activate_delivery_deliveries__delivery_id__activate_post` | Bearer |
| `GET` | `/deliveries/{delivery_id}/balance` | deliveries | `delivery_balance_deliveries__delivery_id__balance_get` | Bearer |
| `POST` | `/deliveries/{delivery_id}/cancel` | deliveries | `cancel_delivery_deliveries__delivery_id__cancel_post` | Bearer |
| `PATCH` | `/deliveries/{delivery_id}/date` | deliveries | `update_delivery_date_deliveries__delivery_id__date_patch` | Bearer |
| `PATCH` | `/deliveries/{delivery_id}/items` | deliveries | `correct_delivery_items_deliveries__delivery_id__items_patch` | Bearer |
| `GET` | `/dispatch` | dispatch | `list_dispatch_jobs_dispatch_get` | Bearer |
| `POST` | `/dispatch` | dispatch | `create_dispatch_job_dispatch_post` | Bearer |
| `POST` | `/dispatch/optimize` | dispatch | `optimize_route_dispatch_optimize_post` | Bearer |
| `DELETE` | `/dispatch/{job_id}` | dispatch | `delete_dispatch_job_dispatch__job_id__delete` | Bearer |
| `GET` | `/dispatch/{job_id}` | dispatch | `get_dispatch_job_dispatch__job_id__get` | Bearer |
| `PATCH` | `/dispatch/{job_id}` | dispatch | `update_dispatch_job_dispatch__job_id__patch` | Bearer |
| `GET` | `/events` | events | `list_events_events_get` | Bearer |
| `GET` | `/export/bills` | dashboard | `export_bills_csv_export_bills_get` | Bearer |
| `GET` | `/export/bills/xlsx` | dashboard | `export_bills_xlsx_export_bills_xlsx_get` | Bearer |
| `GET` | `/export/deliveries` | dashboard | `export_deliveries_csv_export_deliveries_get` | Bearer |
| `GET` | `/export/deliveries/xlsx` | dashboard | `export_deliveries_xlsx_export_deliveries_xlsx_get` | Bearer |
| `GET` | `/export/gatepasses` | dashboard | `export_gatepasses_csv_export_gatepasses_get` | Bearer |
| `GET` | `/export/gatepasses/xlsx` | dashboard | `export_gatepasses_xlsx_export_gatepasses_xlsx_get` | Bearer |
| `GET` | `/gatepasses` | gatepasses | `list_gate_passes_gatepasses_get` | Bearer |
| `POST` | `/gatepasses` | gatepasses | `create_gate_pass_gatepasses_post` | Bearer |
| `POST` | `/gatepasses/reopen-legacy` | gatepasses | `reopen_all_legacy_gate_passes_gatepasses_reopen_legacy_post` | Bearer |
| `GET` | `/gatepasses/{gate_pass_id}` | gatepasses | `get_gate_pass_gatepasses__gate_pass_id__get` | Bearer |
| `PATCH` | `/gatepasses/{gate_pass_id}` | gatepasses | `update_gate_pass_gatepasses__gate_pass_id__patch` | Bearer |
| `POST` | `/gatepasses/{gate_pass_id}/adjust` | gatepasses | `adjust_gate_pass_gatepasses__gate_pass_id__adjust_post` | Bearer |
| `GET` | `/gatepasses/{gate_pass_id}/balance` | gatepasses | `get_gate_pass_balance_gatepasses__gate_pass_id__balance_get` | Bearer |
| `POST` | `/gatepasses/{gate_pass_id}/catch-up-delivery` | gatepasses | `catch_up_delivery_gatepasses__gate_pass_id__catch_up_delivery_post` | Bearer |
| `PATCH` | `/gatepasses/{gate_pass_id}/date` | gatepasses | `update_gate_pass_date_gatepasses__gate_pass_id__date_patch` | Bearer |
| `GET` | `/gatepasses/{gate_pass_id}/deliveries` | gatepasses | `list_gate_pass_deliveries_gatepasses__gate_pass_id__deliveries_get` | Bearer |
| `POST` | `/gatepasses/{gate_pass_id}/mark-delivered` | gatepasses | `mark_gate_pass_delivered_gatepasses__gate_pass_id__mark_delivered_post` | Bearer |
| `GET` | `/gatepasses/{gate_pass_id}/print-data` | gatepasses | `print_gate_pass_data_gatepasses__gate_pass_id__print_data_get` | Bearer |
| `POST` | `/gatepasses/{gate_pass_id}/reopen` | gatepasses | `reopen_legacy_gate_pass_gatepasses__gate_pass_id__reopen_post` | Bearer |
| `PATCH` | `/gatepasses/{gate_pass_id}/status` | gatepasses | `update_gate_pass_status_gatepasses__gate_pass_id__status_patch` | Bearer |
| `GET` | `/health` |  | `health_health_get` | Not indicated |
| `GET` | `/linen/items/{doc_id}` | linen-compat | `get_linen_profile_linen_items__doc_id__get` | Bearer |
| `POST` | `/linen/items/{doc_id}/scan` | linen-compat | `scan_linen_compat_linen_items__doc_id__scan_post` | Bearer |
| `GET` | `/linens` | linens | `list_linens_linens_get` | Bearer |
| `POST` | `/linens` | linens | `create_linen_linens_post` | Bearer |
| `POST` | `/linens/bulk` | linens | `create_linen_bulk_linens_bulk_post` | Bearer |
| `POST` | `/linens/bulk-scan` | linens | `bulk_scan_linens_linens_bulk_scan_post` | Bearer |
| `GET` | `/linens/by-code/{linen_code}` | linens | `get_linen_by_code_linens_by_code__linen_code__get` | Bearer |
| `POST` | `/linens/generate-tags` | linens | `generate_linen_tags_linens_generate_tags_post` | Bearer |
| `GET` | `/linens/live-clock` | linens | `get_live_clock_linens_live_clock_get` | Bearer |
| `GET` | `/linens/missing-in-cycle` | linens | `missing_in_cycle_linens_missing_in_cycle_get` | Bearer |
| `GET` | `/linens/stats/summary` | linens | `get_linen_stats_linens_stats_summary_get` | Bearer |
| `GET` | `/linens/transitions` | linens | `list_transitions_linens_transitions_get` | Bearer |
| `GET` | `/linens/verify/{linen_code}` | linens | `verify_linen_code_linens_verify__linen_code__get` | Bearer |
| `DELETE` | `/linens/{doc_id}` | linens | `delete_linen_linens__doc_id__delete` | Bearer |
| `GET` | `/linens/{doc_id}` | linens | `get_linen_linens__doc_id__get` | Bearer |
| `PATCH` | `/linens/{doc_id}` | linens | `update_linen_linens__doc_id__patch` | Bearer |
| `GET` | `/linens/{doc_id}/events` | linens | `get_linen_events_linens__doc_id__events_get` | Bearer |
| `POST` | `/linens/{doc_id}/scan` | linens | `scan_linen_linens__doc_id__scan_post` | Bearer |
| `GET` | `/loyalty` | loyalty | `list_loyalty_loyalty_get` | Bearer |
| `POST` | `/loyalty/adjust` | loyalty | `adjust_loyalty_loyalty_adjust_post` | Bearer |
| `GET` | `/loyalty/{client_name}` | loyalty | `get_loyalty_loyalty__client_name__get` | Bearer |
| `GET` | `/monthly/sync-status/{year}/{month}` | monthly | `get_sync_status_monthly_sync_status__year___month__get` | Bearer |
| `POST` | `/monthly/trigger-sync` | monthly | `trigger_sync_monthly_trigger_sync_post` | Bearer |
| `POST` | `/monthly/trigger-sync-all` | monthly | `trigger_sync_all_monthly_trigger_sync_all_post` | Bearer |
| `GET` | `/monthly/{kind}/{client_name}/{year}/{month}` | monthly | `get_monthly_matrix_monthly__kind___client_name___year___month__get` | Bearer |
| `PATCH` | `/monthly/{kind}/{client_name}/{year}/{month}/day/{day}/cancel` | monthly | `cancel_monthly_day_monthly__kind___client_name___year___month__day__day__cancel_patch` | Bearer |
| `POST` | `/monthly/{kind}/{client_name}/{year}/{month}/day/{day}/confirm` | monthly | `confirm_monthly_day_monthly__kind___client_name___year___month__day__day__confirm_post` | Bearer |
| `PUT` | `/monthly/{kind}/{client_name}/{year}/{month}/day/{day}/quantities` | monthly | `update_day_quantities_monthly__kind___client_name___year___month__day__day__quantities_put` | Bearer |
| `GET` | `/monthly/{kind}/{client_name}/{year}/{month}/print-data` | monthly | `get_monthly_print_data_monthly__kind___client_name___year___month__print_data_get` | Bearer |
| `GET` | `/notifications/gatepass-pending` | notifications | `gatepass_pending_notifications_gatepass_pending_get` | Bearer |
| `GET` | `/notifications/summary` | notifications | `notification_summary_notifications_summary_get` | Bearer |
| `GET` | `/reconciliation/issues` | reconciliation | `reconciliation_issues_reconciliation_issues_get` | Bearer |
| `GET` | `/reports/billing` | dashboard | `get_billing_report_reports_billing_get` | Bearer |
| `GET` | `/reports/client-wise` | dashboard | `get_client_wise_report_reports_client_wise_get` | Bearer |
| `GET` | `/reports/gatepass-wise` | dashboard | `get_gatepass_wise_report_reports_gatepass_wise_get` | Bearer |
| `GET` | `/reports/item-wise` | dashboard | `get_item_wise_report_reports_item_wise_get` | Bearer |
| `GET` | `/reports/linen-categories` | Reports | `list_linen_categories_reports_linen_categories_get` | Bearer |
| `PUT` | `/reports/linen-categories/mappings` | Reports | `upsert_linen_category_mapping_reports_linen_categories_mappings_put` | Bearer |
| `DELETE` | `/reports/linen-categories/mappings/{item_name}` | Reports | `delete_linen_category_mapping_reports_linen_categories_mappings__item_name__delete` | Bearer |
| `POST` | `/reports/monthly-operations` | Reports | `monthly_operations_report_reports_monthly_operations_post` | Bearer |
| `GET` | `/returns` | Returns | `list_returns_returns_get` | Bearer |
| `POST` | `/returns` | Returns | `create_return_returns_post` | Bearer |
| `GET` | `/returns/pending-resent` | Returns | `pending_resent_items_returns_pending_resent_get` | Bearer |
| `GET` | `/returns/stats/summary` | Returns | `returns_summary_returns_stats_summary_get` | Bearer |
| `GET` | `/returns/{return_id}` | Returns | `get_return_returns__return_id__get` | Bearer |
| `PATCH` | `/returns/{return_id}` | Returns | `update_return_returns__return_id__patch` | Bearer |
| `POST` | `/returns/{return_id}/resent` | Returns | `mark_item_resent_returns__return_id__resent_post` | Bearer |
| `GET` | `/shop-bills` | shop-bills | `list_bills_shop_bills_get` | Bearer |
| `POST` | `/shop-bills` | shop-bills | `create_bill_shop_bills_post` | Bearer |
| `GET` | `/shop-bills/archived` | shop-bills | `list_archived_shop_bills_archived_get` | Bearer |
| `GET` | `/shop-bills/attention-needed` | shop-bills | `attention_needed_shop_bills_attention_needed_get` | Bearer |
| `GET` | `/shop-bills/audit-trail/{bill_id}` | shop-bills | `audit_trail_shop_bills_audit_trail__bill_id__get` | Bearer |
| `POST` | `/shop-bills/batch-create` | shop-bills | `batch_shop_bills_batch_create_post` | Bearer |
| `POST` | `/shop-bills/bulk-delete` | shop-bills | `bulk_delete_shop_bills_bulk_delete_post` | Bearer |
| `POST` | `/shop-bills/bulk-mark-paid` | shop-bills | `bulk_mark_paid_shop_bills_bulk_mark_paid_post` | Bearer |
| `POST` | `/shop-bills/bulk-print-data` | shop-bills | `bulk_print_shop_bills_bulk_print_data_post` | Bearer |
| `POST` | `/shop-bills/bulk-status` | shop-bills | `bulk_status_shop_bills_bulk_status_post` | Bearer |
| `POST` | `/shop-bills/bulk-status-notes` | shop-bills | `bulk_status_notes_shop_bills_bulk_status_notes_post` | Bearer |
| `GET` | `/shop-bills/by-number/{bill_number}` | shop-bills | `by_number_shop_bills_by_number__bill_number__get` | Bearer |
| `GET` | `/shop-bills/by-tag/{tag}` | shop-bills | `by_tag_shop_bills_by_tag__tag__get` | Bearer |
| `POST` | `/shop-bills/calculate-discount` | shop-bills | `calc_disc_shop_bills_calculate_discount_post` | Bearer |
| `POST` | `/shop-bills/calculate-tax` | shop-bills | `calc_tax_shop_bills_calculate_tax_post` | Bearer |
| `GET` | `/shop-bills/client-count/{client_name}` | shop-bills | `client_cnt_shop_bills_client_count__client_name__get` | Bearer |
| `GET` | `/shop-bills/client-loyalty/{client_name}` | shop-bills | `loyalty_shop_bills_client_loyalty__client_name__get` | Bearer |
| `GET` | `/shop-bills/clients/search` | shop-bills | `search_clients_shop_bills_clients_search_get` | Bearer |
| `GET` | `/shop-bills/clients/{client_name}` | shop-bills | `bills_by_client_shop_bills_clients__client_name__get` | Bearer |
| `GET` | `/shop-bills/clients/{client_name}/statement` | shop-bills | `client_statement_shop_bills_clients__client_name__statement_get` | Bearer |
| `GET` | `/shop-bills/count` | shop-bills | `bill_count_shop_bills_count_get` | Bearer |
| `GET` | `/shop-bills/dashboard/summary` | shop-bills | `dashboard_summary_shop_bills_dashboard_summary_get` | Bearer |
| `POST` | `/shop-bills/diff` | shop-bills | `bill_diff_shop_bills_diff_post` | Bearer |
| `POST` | `/shop-bills/expire-old` | shop-bills | `expire_old_shop_bills_expire_old_post` | Bearer |
| `GET` | `/shop-bills/expiring` | shop-bills | `expiring_bills_shop_bills_expiring_get` | Bearer |
| `GET` | `/shop-bills/export/csv` | shop-bills | `export_csv_shop_bills_export_csv_get` | Bearer |
| `POST` | `/shop-bills/export/csv-by-ids` | shop-bills | `csv_ids_shop_bills_export_csv_by_ids_post` | Bearer |
| `POST` | `/shop-bills/export/csv-selected` | shop-bills | `export_csv_selected_shop_bills_export_csv_selected_post` | Bearer |
| `GET` | `/shop-bills/export/json` | shop-bills | `json_export_shop_bills_export_json_get` | Bearer |
| `GET` | `/shop-bills/export/summary` | shop-bills | `export_summary_shop_bills_export_summary_get` | Bearer |
| `POST` | `/shop-bills/from-quotation/{quotation_id}` | shop-bills | `from_quotation_shop_bills_from_quotation__quotation_id__post` | Bearer |
| `POST` | `/shop-bills/fulltext-search` | shop-bills | `fulltext_shop_bills_fulltext_search_post` | Bearer |
| `GET` | `/shop-bills/health` | shop-bills | `health_check_shop_bills_health_get` | Bearer |
| `GET` | `/shop-bills/info` | shop-bills | `api_info_shop_bills_info_get` | Bearer |
| `GET` | `/shop-bills/legacy` | shop-bills | `list_legacy_invoices_shop_bills_legacy_get` | Bearer |
| `POST` | `/shop-bills/legacy` | shop-bills | `create_legacy_invoice_shop_bills_legacy_post` | Bearer |
| `DELETE` | `/shop-bills/legacy/{invoice_id}` | shop-bills | `delete_legacy_invoice_shop_bills_legacy__invoice_id__delete` | Bearer |
| `GET` | `/shop-bills/legacy/{invoice_id}` | shop-bills | `get_legacy_invoice_shop_bills_legacy__invoice_id__get` | Bearer |
| `PUT` | `/shop-bills/legacy/{invoice_id}` | shop-bills | `update_legacy_invoice_shop_bills_legacy__invoice_id__put` | Bearer |
| `POST` | `/shop-bills/legacy/{invoice_id}/mark-paid` | shop-bills | `mark_legacy_invoice_paid_shop_bills_legacy__invoice_id__mark_paid_post` | Bearer |
| `GET` | `/shop-bills/legacy/{invoice_id}/print-data` | shop-bills | `print_legacy_invoice_data_shop_bills_legacy__invoice_id__print_data_get` | Bearer |
| `GET` | `/shop-bills/lookup` | shop-bills | `lookup_shop_bills_lookup_get` | Bearer |
| `POST` | `/shop-bills/manual-bill` | shop-bills | `manual_bill_shop_bills_manual_bill_post` | Bearer |
| `GET` | `/shop-bills/overdue` | shop-bills | `list_overdue_shop_bills_overdue_get` | Bearer |
| `POST` | `/shop-bills/quick-bill` | shop-bills | `quick_bill_shop_bills_quick_bill_post` | Bearer |
| `GET` | `/shop-bills/recent-activity` | shop-bills | `recent_activity_shop_bills_recent_activity_get` | Bearer |
| `GET` | `/shop-bills/recurring/due` | shop-bills | `get_recurring_due_shop_bills_recurring_due_get` | Bearer |
| `GET` | `/shop-bills/recurring/due-v2` | shop-bills | `due_v2_shop_bills_recurring_due_v2_get` | Bearer |
| `GET` | `/shop-bills/reports/tax` | shop-bills | `tax_report_shop_bills_reports_tax_get` | Bearer |
| `GET` | `/shop-bills/schema` | shop-bills | `schema_info_shop_bills_schema_get` | Bearer |
| `POST` | `/shop-bills/search` | shop-bills | `advanced_search_shop_bills_search_post` | Bearer |
| `GET` | `/shop-bills/stats/avg-value` | shop-bills | `avg_value_shop_bills_stats_avg_value_get` | Bearer |
| `GET` | `/shop-bills/stats/by-client` | shop-bills | `stats_by_client_shop_bills_stats_by_client_get` | Bearer |
| `GET` | `/shop-bills/stats/by-status` | shop-bills | `stats_by_status_shop_bills_stats_by_status_get` | Bearer |
| `GET` | `/shop-bills/stats/client-turnaround` | shop-bills | `turnaround_shop_bills_stats_client_turnaround_get` | Bearer |
| `GET` | `/shop-bills/stats/collection-rate` | shop-bills | `collection_rate_shop_bills_stats_collection_rate_get` | Bearer |
| `GET` | `/shop-bills/stats/daily` | shop-bills | `daily_summary_shop_bills_stats_daily_get` | Bearer |
| `GET` | `/shop-bills/stats/date-range` | shop-bills | `date_range_stats_shop_bills_stats_date_range_get` | Bearer |
| `GET` | `/shop-bills/stats/monthly` | shop-bills | `monthly_summary_shop_bills_stats_monthly_get` | Bearer |
| `GET` | `/shop-bills/stats/monthly-trends` | shop-bills | `monthly_trends_shop_bills_stats_monthly_trends_get` | Bearer |
| `GET` | `/shop-bills/stats/overview` | shop-bills | `stats_overview_shop_bills_stats_overview_get` | Bearer |
| `GET` | `/shop-bills/stats/payment-methods` | shop-bills | `pay_methods_shop_bills_stats_payment_methods_get` | Bearer |
| `GET` | `/shop-bills/stats/payment-projection` | shop-bills | `projection_shop_bills_stats_payment_projection_get` | Bearer |
| `GET` | `/shop-bills/stats/payment-summary` | shop-bills | `payment_summary_shop_bills_stats_payment_summary_get` | Bearer |
| `GET` | `/shop-bills/stats/revenue` | shop-bills | `stats_revenue_shop_bills_stats_revenue_get` | Bearer |
| `GET` | `/shop-bills/stats/tag-summary` | shop-bills | `tag_summary_shop_bills_stats_tag_summary_get` | Bearer |
| `GET` | `/shop-bills/stats/top-items` | shop-bills | `top_items_shop_bills_stats_top_items_get` | Bearer |
| `GET` | `/shop-bills/stats/weekly` | shop-bills | `weekly_summary_shop_bills_stats_weekly_get` | Bearer |
| `GET` | `/shop-bills/stats/yearly` | shop-bills | `yearly_summary_shop_bills_stats_yearly_get` | Bearer |
| `GET` | `/shop-bills/tags` | shop-bills | `all_tags_shop_bills_tags_get` | Bearer |
| `GET` | `/shop-bills/templates` | shop-bills | `list_templates_shop_bills_templates_get` | Bearer |
| `POST` | `/shop-bills/templates` | shop-bills | `create_template_shop_bills_templates_post` | Bearer |
| `DELETE` | `/shop-bills/templates/{template_id}` | shop-bills | `delete_template_shop_bills_templates__template_id__delete` | Bearer |
| `GET` | `/shop-bills/templates/{template_id}` | shop-bills | `get_template_shop_bills_templates__template_id__get` | Bearer |
| `PATCH` | `/shop-bills/templates/{template_id}` | shop-bills | `update_tpl_shop_bills_templates__template_id__patch` | Bearer |
| `POST` | `/shop-bills/templates/{template_id}/duplicate` | shop-bills | `dup_template_shop_bills_templates__template_id__duplicate_post` | Bearer |
| `GET` | `/shop-bills/templates/{template_id}/usage` | shop-bills | `tpl_usage_shop_bills_templates__template_id__usage_get` | Bearer |
| `GET` | `/shop-bills/this-month` | shop-bills | `bills_this_month_shop_bills_this_month_get` | Bearer |
| `GET` | `/shop-bills/this-week` | shop-bills | `bills_this_week_shop_bills_this_week_get` | Bearer |
| `GET` | `/shop-bills/today` | shop-bills | `bills_today_shop_bills_today_get` | Bearer |
| `DELETE` | `/shop-bills/{bill_id}` | shop-bills | `delete_bill_shop_bills__bill_id__delete` | Bearer |
| `GET` | `/shop-bills/{bill_id}` | shop-bills | `get_bill_shop_bills__bill_id__get` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}` | shop-bills | `update_bill_shop_bills__bill_id__patch` | Bearer |
| `POST` | `/shop-bills/{bill_id}/archive` | shop-bills | `archive_bill_shop_bills__bill_id__archive_post` | Bearer |
| `GET` | `/shop-bills/{bill_id}/attachments` | shop-bills | `get_att_shop_bills__bill_id__attachments_get` | Bearer |
| `POST` | `/shop-bills/{bill_id}/attachments` | shop-bills | `add_att_shop_bills__bill_id__attachments_post` | Bearer |
| `DELETE` | `/shop-bills/{bill_id}/attachments/{index}` | shop-bills | `del_att_shop_bills__bill_id__attachments__index__delete` | Bearer |
| `POST` | `/shop-bills/{bill_id}/cancel-recurring` | shop-bills | `cancel_recurring_shop_bills__bill_id__cancel_recurring_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/credit-note` | shop-bills | `credit_note_shop_bills__bill_id__credit_note_post` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/delivery-date` | shop-bills | `change_delivery_date_shop_bills__bill_id__delivery_date_patch` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/discount` | shop-bills | `update_discount_shop_bills__bill_id__discount_patch` | Bearer |
| `POST` | `/shop-bills/{bill_id}/duplicate` | shop-bills | `duplicate_bill_shop_bills__bill_id__duplicate_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/duplicate-options` | shop-bills | `dup_opts_shop_bills__bill_id__duplicate_options_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/item` | shop-bills | `add_item_shop_bills__bill_id__item_post` | Bearer |
| `DELETE` | `/shop-bills/{bill_id}/item/{item_index}` | shop-bills | `remove_item_shop_bills__bill_id__item__item_index__delete` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/items/bulk-update` | shop-bills | `bulk_items_shop_bills__bill_id__items_bulk_update_patch` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/items/reorder` | shop-bills | `reorder_items_shop_bills__bill_id__items_reorder_patch` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/items/{item_index}` | shop-bills | `update_item_shop_bills__bill_id__items__item_index__patch` | Bearer |
| `DELETE` | `/shop-bills/{bill_id}/link-quotation` | shop-bills | `unlink_quotation_shop_bills__bill_id__link_quotation_delete` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/link-quotation` | shop-bills | `link_quotation_shop_bills__bill_id__link_quotation_patch` | Bearer |
| `POST` | `/shop-bills/{bill_id}/lock` | shop-bills | `lock_bill_shop_bills__bill_id__lock_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/make-recurring` | shop-bills | `make_recurring_shop_bills__bill_id__make_recurring_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/mark-delivered` | shop-bills | `mark_delivered_shop_bills__bill_id__mark_delivered_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/merge-bills` | shop-bills | `merge_bills_shop_bills__bill_id__merge_bills_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/notes` | shop-bills | `update_notes_shop_bills__bill_id__notes_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/notes-category` | shop-bills | `note_cat_shop_bills__bill_id__notes_category_post` | Bearer |
| `GET` | `/shop-bills/{bill_id}/notes-history` | shop-bills | `get_notes_history_shop_bills__bill_id__notes_history_get` | Bearer |
| `GET` | `/shop-bills/{bill_id}/payment-history` | shop-bills | `payment_history_shop_bills__bill_id__payment_history_get` | Bearer |
| `GET` | `/shop-bills/{bill_id}/print-data` | shop-bills | `print_data_shop_bills__bill_id__print_data_get` | Bearer |
| `POST` | `/shop-bills/{bill_id}/record-payment` | shop-bills | `record_payment_shop_bills__bill_id__record_payment_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/refund` | shop-bills | `refund_shop_bills__bill_id__refund_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/restore` | shop-bills | `restore_bill_shop_bills__bill_id__restore_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/split-bill` | shop-bills | `split_bill_shop_bills__bill_id__split_bill_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/status` | shop-bills | `change_status_shop_bills__bill_id__status_post` | Bearer |
| `POST` | `/shop-bills/{bill_id}/tag` | shop-bills | `add_tag_shop_bills__bill_id__tag_post` | Bearer |
| `DELETE` | `/shop-bills/{bill_id}/tag/{tag}` | shop-bills | `remove_tag_shop_bills__bill_id__tag__tag__delete` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/taxes` | shop-bills | `update_taxes_shop_bills__bill_id__taxes_patch` | Bearer |
| `GET` | `/shop-bills/{bill_id}/timeline` | shop-bills | `bill_timeline_shop_bills__bill_id__timeline_get` | Bearer |
| `POST` | `/shop-bills/{bill_id}/transfer-client` | shop-bills | `transfer_client_shop_bills__bill_id__transfer_client_post` | Bearer |
| `PATCH` | `/shop-bills/{bill_id}/transport-fee` | shop-bills | `update_transport_fee_shop_bills__bill_id__transport_fee_patch` | Bearer |
| `POST` | `/shop-bills/{bill_id}/unlock` | shop-bills | `unlock_bill_shop_bills__bill_id__unlock_post` | Bearer |
| `GET` | `/shop-bills/{bill_id}/versions` | shop-bills | `versions_shop_bills__bill_id__versions_get` | Bearer |
| `POST` | `/shop-bills/{bill_id}/void` | shop-bills | `void_bill_shop_bills__bill_id__void_post` | Bearer |
| `GET` | `/today-sheet` | today-sheet | `get_today_sheet_today_sheet_get` | Bearer |
| `POST` | `/today-sheet/commit` | today-sheet | `commit_today_sheet_today_sheet_commit_post` | Bearer |

### user-service

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/` |  | `root__get` | Not indicated |
| `GET` | `/admin/database/status` | admin-database | `database_status_admin_database_status_get` | Bearer |
| `POST` | `/admin/database/sync-local` | admin-database | `sync_local_admin_database_sync_local_post` | Bearer |
| `GET` | `/admin/database/sync-logs` | admin-database | `sync_logs_admin_database_sync_logs_get` | Bearer |
| `POST` | `/admin/database/sync-secondary` | admin-database | `sync_secondary_admin_database_sync_secondary_post` | Bearer |
| `GET` | `/admin/route-access` |  | `admin_get_route_access_admin_route_access_get` | Bearer |
| `PUT` | `/admin/route-access` |  | `admin_put_route_access_admin_route_access_put` | Bearer |
| `POST` | `/auth/bootstrap` |  | `bootstrap_first_admin_auth_bootstrap_post` | Not indicated |
| `POST` | `/auth/laundry` | laundries | `switch_laundry_auth_laundry_post` | Bearer |
| `POST` | `/auth/login` |  | `login_auth_login_post` | Not indicated |
| `POST` | `/auth/refresh` |  | `refresh_token_auth_refresh_post` | Bearer |
| `GET` | `/auth/status` |  | `auth_status_auth_status_get` | Bearer |
| `POST` | `/auth/switch-hotel` |  | `switch_hotel_auth_switch_hotel_post` | Bearer |
| `POST` | `/auth/switch-laundry` |  | `switch_laundry_auth_switch_laundry_post` | Bearer |
| `POST` | `/auth/switch-shop` |  | `switch_shop_auth_switch_shop_post` | Bearer |
| `GET` | `/client/auth/laundries` |  | `client_laundries_client_auth_laundries_get` | Bearer |
| `POST` | `/client/auth/login` |  | `client_login_client_auth_login_post` | Not indicated |
| `POST` | `/client/auth/refresh` |  | `client_refresh_token_client_auth_refresh_post` | Bearer |
| `GET` | `/client/auth/status` |  | `client_status_client_auth_status_get` | Bearer |
| `POST` | `/client/auth/switch` |  | `client_switch_client_auth_switch_post` | Bearer |
| `GET` | `/client/staff` |  | `list_client_staff_client_staff_get` | Bearer |
| `POST` | `/client/staff` |  | `create_client_staff_client_staff_post` | Bearer |
| `GET` | `/clients` |  | `list_clients_clients_get` | Bearer |
| `POST` | `/clients` |  | `create_client_clients_post` | Bearer |
| `PATCH` | `/clients/{client_id}/status` |  | `update_client_status_clients__client_id__status_patch` | Bearer |
| `GET` | `/health` |  | `health_health_get` | Not indicated |
| `GET` | `/hotels` | hotels | `list_hotels_hotels_get` | Bearer |
| `GET` | `/hotels/available` | hotels | `list_available_hotels_hotels_available_get` | Bearer |
| `POST` | `/hotels` | hotels | `create_hotel_hotels_post` | Bearer |
| `GET` | `/hotels/{hotel_id}` | hotels | `get_hotel_hotels__hotel_id__get` | Bearer |
| `PUT` | `/hotels/{hotel_id}` | hotels | `update_hotel_hotels__hotel_id__put` | Bearer |
| `POST` | `/hotels/{hotel_id}/admins` | hotels | `create_hotel_admin_hotels__hotel_id__admins_post` | Bearer |
| `POST` | `/hotels/{hotel_id}/enter` | hotels | `enter_hotel_hotels__hotel_id__enter_post` | Bearer |
| `GET` | `/hotels/{hotel_id}/members` | hotels | `list_members_hotels__hotel_id__members_get` | Bearer |
| `POST` | `/hotels/{hotel_id}/members` | hotels | `add_member_hotels__hotel_id__members_post` | Bearer |
| `DELETE` | `/hotels/{hotel_id}/members/{auth_id}` | hotels | `remove_member_hotels__hotel_id__members__auth_id__delete` | Bearer |
| `POST` | `/hotels/{hotel_id}/status` | hotels | `set_status_hotels__hotel_id__status_post` | Bearer |
| `GET` | `/laundries` | laundries | `list_laundries_laundries_get` | Bearer |
| `POST` | `/laundries` | laundries | `create_laundry_laundries_post` | Bearer |
| `GET` | `/laundries/{laundry_id}` | laundries | `get_laundry_laundries__laundry_id__get` | Bearer |
| `PUT` | `/laundries/{laundry_id}` | laundries | `update_laundry_laundries__laundry_id__put` | Bearer |
| `POST` | `/laundries/{laundry_id}/enter` | laundries | `enter_laundry_laundries__laundry_id__enter_post` | Bearer |
| `GET` | `/laundries/{laundry_id}/members` | laundries | `list_members_laundries__laundry_id__members_get` | Bearer |
| `POST` | `/laundries/{laundry_id}/members` | laundries | `add_member_laundries__laundry_id__members_post` | Bearer |
| `DELETE` | `/laundries/{laundry_id}/members/{auth_id}` | laundries | `remove_member_laundries__laundry_id__members__auth_id__delete` | Bearer |
| `POST` | `/laundries/{laundry_id}/status` | laundries | `set_status_laundries__laundry_id__status_post` | Bearer |
| `GET` | `/platform/hierarchy` | laundries | `get_platform_hierarchy_platform_hierarchy_get` | Bearer |
| `GET` | `/shops` | shops | `list_shops_shops_get` | Bearer |
| `POST` | `/shops` | shops | `create_shop_shops_post` | Bearer |
| `GET` | `/shops/{shop_id}` | shops | `get_shop_shops__shop_id__get` | Bearer |
| `PUT` | `/shops/{shop_id}` | shops | `update_shop_shops__shop_id__put` | Bearer |
| `POST` | `/shops/{shop_id}/admins` | shops | `create_shop_admin_shops__shop_id__admins_post` | Bearer |
| `POST` | `/shops/{shop_id}/enter` | shops | `enter_shop_shops__shop_id__enter_post` | Bearer |
| `GET` | `/shops/{shop_id}/members` | shops | `list_members_shops__shop_id__members_get` | Bearer |
| `POST` | `/shops/{shop_id}/members` | shops | `add_member_shops__shop_id__members_post` | Bearer |
| `DELETE` | `/shops/{shop_id}/members/{auth_id}` | shops | `remove_member_shops__shop_id__members__auth_id__delete` | Bearer |
| `POST` | `/shops/{shop_id}/status` | shops | `set_status_shops__shop_id__status_post` | Bearer |
| `GET` | `/users` |  | `get_all_users_users_get` | Bearer |
| `POST` | `/users` |  | `create_user_users_post` | Bearer |
| `GET` | `/users/auth/{auth_id}` |  | `get_user_by_auth_id_users_auth__auth_id__get` | Bearer |
| `GET` | `/users/count` |  | `count_users_users_count_get` | Bearer |
| `GET` | `/users/email/{email}` |  | `get_user_by_email_users_email__email__get` | Bearer |
| `GET` | `/users/employee/{employee_id}` |  | `get_user_by_employee_id_users_employee__employee_id__get` | Bearer |
| `DELETE` | `/users/{user_id}` |  | `delete_user_users__user_id__delete` | Bearer |
| `GET` | `/users/{user_id}` |  | `get_user_users__user_id__get` | Bearer |
| `PUT` | `/users/{user_id}` |  | `update_user_users__user_id__put` | Bearer |
| `GET` | `/users/{user_id}/hotels` |  | `list_hotel_memberships_users__user_id__hotels_get` | Bearer |
| `POST` | `/users/{user_id}/hotels` |  | `grant_hotel_membership_users__user_id__hotels_post` | Bearer |
| `DELETE` | `/users/{user_id}/hotels/{hotel_id}` |  | `revoke_hotel_membership_users__user_id__hotels__hotel_id__delete` | Bearer |
| `PATCH` | `/users/{user_id}/hotels/{hotel_id}` |  | `set_hotel_membership_status_users__user_id__hotels__hotel_id__patch` | Bearer |
| `GET` | `/users/{user_id}/laundries` |  | `list_memberships_users__user_id__laundries_get` | Bearer |
| `POST` | `/users/{user_id}/laundries` |  | `grant_membership_users__user_id__laundries_post` | Bearer |
| `DELETE` | `/users/{user_id}/laundries/{laundry_id}` |  | `revoke_membership_users__user_id__laundries__laundry_id__delete` | Bearer |
| `PATCH` | `/users/{user_id}/laundries/{laundry_id}` |  | `set_membership_status_users__user_id__laundries__laundry_id__patch` | Bearer |
| `PATCH` | `/users/{user_id}/password` |  | `update_password_users__user_id__password_patch` | Bearer |
| `PATCH` | `/users/{user_id}/profile` |  | `update_profile_users__user_id__profile_patch` | Bearer |
| `GET` | `/users/{user_id}/shops` |  | `list_shop_memberships_users__user_id__shops_get` | Bearer |
| `POST` | `/users/{user_id}/shops` |  | `grant_shop_membership_users__user_id__shops_post` | Bearer |
| `DELETE` | `/users/{user_id}/shops/{shop_id}` |  | `revoke_shop_membership_users__user_id__shops__shop_id__delete` | Bearer |
| `PATCH` | `/users/{user_id}/shops/{shop_id}` |  | `set_shop_membership_status_users__user_id__shops__shop_id__patch` | Bearer |
| `PATCH` | `/users/{user_id}/status` |  | `update_status_users__user_id__status_patch` | Bearer |

### laundry-management

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/` |  | `root__get` | Not indicated |
| `GET` | `/api/advances` | Salary Advances | `list_advances_api_advances_get` | Bearer |
| `POST` | `/api/advances` | Salary Advances | `create_advance_api_advances_post` | Bearer |
| `DELETE` | `/api/advances/{advance_id}` | Salary Advances | `cancel_advance_api_advances__advance_id__delete` | Bearer |
| `GET` | `/api/advances/{advance_id}` | Salary Advances | `get_advance_api_advances__advance_id__get` | Bearer |
| `PUT` | `/api/advances/{advance_id}` | Salary Advances | `update_advance_api_advances__advance_id__put` | Bearer |
| `GET` | `/api/attendance` | Salary Management | `list_attendance_range_api_attendance_get` | Bearer |
| `POST` | `/api/attendance/bulk` | Salary Management | `bulk_set_attendance_api_attendance_bulk_post` | Bearer |
| `POST` | `/api/attendance/bulk-day` | Salary Management | `bulk_day_attendance_api_attendance_bulk_day_post` | Bearer |
| `GET` | `/api/attendance/summary` | Salary Management | `attendance_summary_api_attendance_summary_get` | Bearer |
| `DELETE` | `/api/attendance/{attendance_id}` | Employees & Salaries | `delete_attendance_api_attendance__attendance_id__delete` | Bearer |
| `PUT` | `/api/attendance/{attendance_id}` | Employees & Salaries | `update_attendance_api_attendance__attendance_id__put` | Bearer |
| `GET` | `/api/audit-logs` | Dashboard | `list_audit_logs_api_audit_logs_get` | Bearer |
| `GET` | `/api/company-settings` | Company Settings | `get_settings_api_company_settings_get` | Bearer |
| `PUT` | `/api/company-settings` | Company Settings | `update_settings_api_company_settings_put` | Bearer |
| `GET` | `/api/company-settings/electricity-meter-analytics` | Company Settings | `electricity_meter_analytics_api_company_settings_electricity_meter_analytics_get` | Bearer |
| `GET` | `/api/company-settings/electricity-meter-projection` | Company Settings | `electricity_meter_projection_api_company_settings_electricity_meter_projection_get` | Bearer |
| `GET` | `/api/company-settings/electricity-meter-readings` | Company Settings | `list_electricity_meter_readings_api_company_settings_electricity_meter_readings_get` | Bearer |
| `POST` | `/api/company-settings/electricity-meter-readings` | Company Settings | `create_electricity_meter_reading_api_company_settings_electricity_meter_readings_post` | Bearer |
| `PUT` | `/api/company-settings/electricity-meter-readings/{reading_id}` | Company Settings | `update_electricity_meter_reading_api_company_settings_electricity_meter_readings__reading_id__put` | Bearer |
| `GET` | `/api/company-settings/electricity-meter-usage` | Company Settings | `electricity_meter_usage_api_company_settings_electricity_meter_usage_get` | Bearer |
| `GET` | `/api/customers` | Customers | `list_customers_api_customers_get` | Bearer |
| `POST` | `/api/customers` | Customers | `create_customer_api_customers_post` | Bearer |
| `GET` | `/api/customers/summary` | Customers | `customer_summary_api_customers_summary_get` | Bearer |
| `DELETE` | `/api/customers/{customer_id}` | Customers | `delete_customer_api_customers__customer_id__delete` | Bearer |
| `GET` | `/api/customers/{customer_id}` | Customers | `get_customer_api_customers__customer_id__get` | Bearer |
| `PUT` | `/api/customers/{customer_id}` | Customers | `update_customer_api_customers__customer_id__put` | Bearer |
| `GET` | `/api/customers/{customer_id}/rates` | Customers | `list_customer_rates_api_customers__customer_id__rates_get` | Bearer |
| `POST` | `/api/customers/{customer_id}/rates` | Customers | `add_customer_rate_api_customers__customer_id__rates_post` | Bearer |
| `DELETE` | `/api/customers/{customer_id}/rates/{rate_id}` | Customers | `delete_customer_rate_api_customers__customer_id__rates__rate_id__delete` | Bearer |
| `GET` | `/api/dashboard` | Dashboard | `dashboard_api_dashboard_get` | Bearer |
| `GET` | `/api/employees` | Employees & Salaries | `list_employees_api_employees_get` | Bearer |
| `POST` | `/api/employees` | Employees & Salaries | `create_employee_api_employees_post` | Bearer |
| `DELETE` | `/api/employees/{employee_id}` | Employees & Salaries | `delete_employee_api_employees__employee_id__delete` | Bearer |
| `GET` | `/api/employees/{employee_id}` | Employees & Salaries | `get_employee_api_employees__employee_id__get` | Bearer |
| `PUT` | `/api/employees/{employee_id}` | Employees & Salaries | `update_employee_api_employees__employee_id__put` | Bearer |
| `POST` | `/api/employees/{employee_id}/activate` | Employees & Salaries | `activate_employee_api_employees__employee_id__activate_post` | Bearer |
| `GET` | `/api/employees/{employee_id}/advances` | Salary Advances | `list_employee_advances_api_employees__employee_id__advances_get` | Bearer |
| `GET` | `/api/employees/{employee_id}/advances/summary` | Salary Advances | `employee_advances_summary_api_employees__employee_id__advances_summary_get` | Bearer |
| `GET` | `/api/employees/{employee_id}/attendance` | Employees & Salaries | `list_attendance_api_employees__employee_id__attendance_get` | Bearer |
| `POST` | `/api/employees/{employee_id}/attendance` | Employees & Salaries | `create_attendance_api_employees__employee_id__attendance_post` | Bearer |
| `GET` | `/api/employees/{employee_id}/salaries` | Employees & Salaries | `list_salaries_api_employees__employee_id__salaries_get` | Bearer |
| `POST` | `/api/employees/{employee_id}/salaries` | Employees & Salaries | `create_salary_api_employees__employee_id__salaries_post` | Bearer |
| `PUT` | `/api/employees/{employee_id}/salaries/{salary_id}` | Employees & Salaries | `update_salary_api_employees__employee_id__salaries__salary_id__put` | Bearer |
| `GET` | `/api/employees/{employee_id}/salary-history` | Salary Management | `employee_salary_history_api_employees__employee_id__salary_history_get` | Bearer |
| `GET` | `/api/expenses` | Expenses | `list_expenses_api_expenses_get` | Bearer |
| `POST` | `/api/expenses` | Expenses | `create_expense_api_expenses_post` | Bearer |
| `GET` | `/api/expenses/categories` | Expenses | `list_expense_categories_api_expenses_categories_get` | Bearer |
| `POST` | `/api/expenses/categories` | Expenses | `create_expense_category_api_expenses_categories_post` | Bearer |
| `DELETE` | `/api/expenses/categories/{category_id}` | Expenses | `delete_expense_category_api_expenses_categories__category_id__delete` | Bearer |
| `GET` | `/api/expenses/summary` | Expenses | `expenses_summary_api_expenses_summary_get` | Bearer |
| `GET` | `/api/expenses/templates` | Expenses | `list_expense_templates_api_expenses_templates_get` | Bearer |
| `POST` | `/api/expenses/templates` | Expenses | `create_expense_template_api_expenses_templates_post` | Bearer |
| `DELETE` | `/api/expenses/templates/{template_id}` | Expenses | `delete_expense_template_api_expenses_templates__template_id__delete` | Bearer |
| `DELETE` | `/api/expenses/{expense_id}` | Expenses | `delete_expense_api_expenses__expense_id__delete` | Bearer |
| `PUT` | `/api/expenses/{expense_id}` | Expenses | `update_expense_api_expenses__expense_id__put` | Bearer |
| `GET` | `/api/extra-work/categories` | Extra Work | `list_categories_api_extra_work_categories_get` | Bearer |
| `POST` | `/api/extra-work/categories` | Extra Work | `create_category_api_extra_work_categories_post` | Bearer |
| `DELETE` | `/api/extra-work/categories/{category_id}` | Extra Work | `delete_category_api_extra_work_categories__category_id__delete` | Bearer |
| `GET` | `/api/extra-work/categories/{category_id}` | Extra Work | `get_category_api_extra_work_categories__category_id__get` | Bearer |
| `PUT` | `/api/extra-work/categories/{category_id}` | Extra Work | `update_category_api_extra_work_categories__category_id__put` | Bearer |
| `GET` | `/api/extra-work/records` | Extra Work | `list_records_api_extra_work_records_get` | Bearer |
| `POST` | `/api/extra-work/records` | Extra Work | `create_record_api_extra_work_records_post` | Bearer |
| `DELETE` | `/api/extra-work/records/{record_id}` | Extra Work | `delete_record_api_extra_work_records__record_id__delete` | Bearer |
| `PUT` | `/api/extra-work/records/{record_id}` | Extra Work | `update_record_api_extra_work_records__record_id__put` | Bearer |
| `GET` | `/api/health` |  | `health_api_health_get` | Not indicated |
| `GET` | `/api/holidays` | Holidays | `list_holidays_api_holidays_get` | Bearer |
| `POST` | `/api/holidays` | Holidays | `create_holiday_api_holidays_post` | Bearer |
| `GET` | `/api/holidays/check/{date}` | Holidays | `check_holiday_api_holidays_check__date__get` | Bearer |
| `DELETE` | `/api/holidays/{holiday_id}` | Holidays | `delete_holiday_api_holidays__holiday_id__delete` | Bearer |
| `GET` | `/api/holidays/{holiday_id}` | Holidays | `get_holiday_api_holidays__holiday_id__get` | Bearer |
| `PUT` | `/api/holidays/{holiday_id}` | Holidays | `update_holiday_api_holidays__holiday_id__put` | Bearer |
| `POST` | `/api/import/execute` | Import & Export | `execute_import_api_import_execute_post` | Bearer |
| `GET` | `/api/import/history` | Import & Export | `import_history_api_import_history_get` | Bearer |
| `POST` | `/api/import/preview` | Import & Export | `preview_import_api_import_preview_post` | Bearer |
| `GET` | `/api/import/template` | Import & Export | `download_template_api_import_template_get` | Bearer |
| `GET` | `/api/items` | Items & Categories | `list_items_api_items_get` | Bearer |
| `POST` | `/api/items` | Items & Categories | `create_item_api_items_post` | Bearer |
| `GET` | `/api/items/categories` | Items & Categories | `list_categories_api_items_categories_get` | Bearer |
| `POST` | `/api/items/categories` | Items & Categories | `create_category_api_items_categories_post` | Bearer |
| `DELETE` | `/api/items/categories/{category_id}` | Items & Categories | `delete_category_api_items_categories__category_id__delete` | Bearer |
| `PUT` | `/api/items/categories/{category_id}` | Items & Categories | `update_category_api_items_categories__category_id__put` | Bearer |
| `DELETE` | `/api/items/{item_id}` | Items & Categories | `delete_item_api_items__item_id__delete` | Bearer |
| `GET` | `/api/items/{item_id}` | Items & Categories | `get_item_api_items__item_id__get` | Bearer |
| `PUT` | `/api/items/{item_id}` | Items & Categories | `update_item_api_items__item_id__put` | Bearer |
| `GET` | `/api/payments` | Payments | `list_payments_api_payments_get` | Bearer |
| `POST` | `/api/payments` | Payments | `create_payment_api_payments_post` | Bearer |
| `DELETE` | `/api/payments/{payment_id}` | Payments | `delete_payment_api_payments__payment_id__delete` | Bearer |
| `GET` | `/api/reports/daily` | Reports | `daily_report_api_reports_daily_get` | Bearer |
| `GET` | `/api/reports/data-quality` | Reports | `data_quality_report_api_reports_data_quality_get` | Bearer |
| `GET` | `/api/reports/health` | Reports | `reports_health_api_reports_health_get` | Bearer |
| `GET` | `/api/reports/hotel-wise` | Reports | `hotel_wise_report_api_reports_hotel_wise_get` | Bearer |
| `GET` | `/api/reports/item-wise` | Reports | `item_wise_report_api_reports_item_wise_get` | Bearer |
| `GET` | `/api/reports/master` | Reports | `master_report_api_reports_master_get` | Bearer |
| `GET` | `/api/reports/monthly` | Reports | `monthly_report_api_reports_monthly_get` | Bearer |
| `GET` | `/api/reports/outstanding` | Reports | `outstanding_report_api_reports_outstanding_get` | Bearer |
| `GET` | `/api/reports/profit-loss` | Reports | `profit_loss_report_api_reports_profit_loss_get` | Bearer |
| `GET` | `/api/reports/range` | Reports | `range_report_api_reports_range_get` | Bearer |
| `GET` | `/api/reports/saved` | Reports | `list_saved_reports_api_reports_saved_get` | Bearer |
| `POST` | `/api/reports/saved` | Reports | `create_saved_report_api_reports_saved_post` | Bearer |
| `DELETE` | `/api/reports/saved/{report_id}` | Reports | `delete_saved_report_api_reports_saved__report_id__delete` | Bearer |
| `PUT` | `/api/reports/saved/{report_id}` | Reports | `update_saved_report_api_reports_saved__report_id__put` | Bearer |
| `GET` | `/api/salary/calculate` | Salary Management | `calculate_salary_api_salary_calculate_get` | Bearer |
| `POST` | `/api/salary/calculate` | Salary Management | `calculate_salary_api_salary_calculate_post` | Bearer |
| `GET` | `/api/salary/calculate-period` | Salary Management | `calculate_period_salary_api_salary_calculate_period_get` | Bearer |
| `POST` | `/api/salary/calculate-period` | Salary Management | `calculate_period_salary_api_salary_calculate_period_post` | Bearer |
| `GET` | `/api/salary/packages` | Salary Management | `list_salary_packages_api_salary_packages_get` | Bearer |
| `POST` | `/api/salary/packages` | Salary Management | `upsert_salary_package_api_salary_packages_post` | Bearer |
| `DELETE` | `/api/salary/packages/{package_id}` | Salary Management | `delete_salary_package_api_salary_packages__package_id__delete` | Bearer |
| `PUT` | `/api/salary/packages/{package_id}` | Salary Management | `update_salary_package_api_salary_packages__package_id__put` | Bearer |
| `GET` | `/api/salary/payroll-preview` | Salary Management | `payroll_preview_api_salary_payroll_preview_get` | Bearer |
| `POST` | `/api/salary/payroll-run` | Salary Management | `run_payroll_api_salary_payroll_run_post` | Bearer |
| `POST` | `/api/salary/slip` | Salary Management | `create_salary_slip_api_salary_slip_post` | Bearer |
| `GET` | `/api/salary/slips` | Salary Management | `list_salary_slips_api_salary_slips_get` | Bearer |
| `DELETE` | `/api/salary/slips/{slip_id}` | Salary Management | `delete_salary_slip_api_salary_slips__slip_id__delete` | Bearer |
| `GET` | `/api/salary/slips/{slip_id}` | Salary Management | `get_salary_slip_api_salary_slips__slip_id__get` | Bearer |
| `PUT` | `/api/salary/slips/{slip_id}` | Salary Management | `update_salary_slip_api_salary_slips__slip_id__put` | Bearer |
| `POST` | `/api/salary/slips/{slip_id}/cancel` | Salary Management | `cancel_salary_slip_api_salary_slips__slip_id__cancel_post` | Bearer |
| `POST` | `/api/salary/slips/{slip_id}/finalize` | Salary Management | `finalize_salary_slip_api_salary_slips__slip_id__finalize_post` | Bearer |
| `POST` | `/api/salary/slips/{slip_id}/pay` | Salary Management | `mark_salary_paid_api_salary_slips__slip_id__pay_post` | Bearer |
| `GET` | `/api/transactions` | Transactions | `list_transactions_api_transactions_get` | Bearer |
| `POST` | `/api/transactions` | Transactions | `create_transaction_api_transactions_post` | Bearer |
| `POST` | `/api/transactions/bulk` | Transactions | `bulk_create_transactions_api_transactions_bulk_post` | Bearer |
| `DELETE` | `/api/transactions/{transaction_id}` | Transactions | `delete_transaction_api_transactions__transaction_id__delete` | Bearer |
| `GET` | `/api/transactions/{transaction_id}` | Transactions | `get_transaction_api_transactions__transaction_id__get` | Bearer |
| `PUT` | `/api/transactions/{transaction_id}` | Transactions | `update_transaction_api_transactions__transaction_id__put` | Bearer |

### quotation-service

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/` |  | `root__get` | Not indicated |
| `GET` | `/admin/database/status` | admin-database | `database_status_admin_database_status_get` | Bearer |
| `POST` | `/admin/database/sync-local` | admin-database | `sync_local_admin_database_sync_local_post` | Bearer |
| `GET` | `/admin/database/sync-logs` | admin-database | `sync_logs_admin_database_sync_logs_get` | Bearer |
| `POST` | `/admin/database/sync-secondary` | admin-database | `sync_secondary_admin_database_sync_secondary_post` | Bearer |
| `GET` | `/chat/admin/conversations` | chat | `admin_list_conversations_chat_admin_conversations_get` | Bearer |
| `GET` | `/chat/admin/conversations/{conversation_id}` | chat | `admin_get_conversation_chat_admin_conversations__conversation_id__get` | Bearer |
| `PATCH` | `/chat/admin/conversations/{conversation_id}` | chat | `admin_update_conversation_chat_admin_conversations__conversation_id__patch` | Bearer |
| `POST` | `/chat/admin/conversations/{conversation_id}/messages` | chat | `admin_post_message_chat_admin_conversations__conversation_id__messages_post` | Bearer |
| `GET` | `/chat/conversations/{conversation_id}` | chat | `get_guest_conversation_chat_conversations__conversation_id__get` | Not indicated |
| `POST` | `/chat/conversations/{conversation_id}/messages` | chat | `post_guest_message_chat_conversations__conversation_id__messages_post` | Not indicated |
| `POST` | `/chat/conversations/{conversation_id}/participants` | chat | `add_participant_chat_conversations__conversation_id__participants_post` | Not indicated |
| `GET` | `/health` |  | `health_health_get` | Not indicated |
| `GET` | `/quotations` |  | `get_all_quotations_quotations_get` | Bearer |
| `POST` | `/quotations` |  | `create_quotation_quotations_post` | Bearer |
| `GET` | `/quotations/guest/shop` |  | `get_shop_quotations_guest_quotations_guest_shop_get` | Not indicated |
| `DELETE` | `/quotations/{quotation_id}` |  | `delete_quotation_quotations__quotation_id__delete` | Bearer |
| `GET` | `/quotations/{quotation_id}` |  | `get_quotation_quotations__quotation_id__get` | Bearer |
| `PUT` | `/quotations/{quotation_id}` |  | `update_quotation_quotations__quotation_id__put` | Bearer |
| `PATCH` | `/quotations/{quotation_id}/link-hotel` |  | `link_quotation_to_hotel_quotations__quotation_id__link_hotel_patch` | Bearer |
| `POST` | `/quotations/{quotation_id}/status` |  | `advance_quotation_status_quotations__quotation_id__status_post` | Bearer |
| `GET` | `/quotations/{quotation_id}/tags` |  | `list_quotation_tags_quotations__quotation_id__tags_get` | Bearer |
| `POST` | `/quotations/{quotation_id}/tags` |  | `create_quotation_tags_quotations__quotation_id__tags_post` | Bearer |
| `GET` | `/quotations/{quotation_id}/tracking` |  | `track_quotation_quotations__quotation_id__tracking_get` | Not indicated |
| `GET` | `/tags/{code}` |  | `lookup_tag_tags__code__get` | Not indicated |
| `GET` | `/tags/{code}/tracking` |  | `tag_tracking_tags__code__tracking_get` | Not indicated |

### worker-service

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/` |  | `root__get` | Not indicated |
| `GET` | `/daily-logs` |  | `get_all_daily_logs_daily_logs_get` | Bearer |
| `POST` | `/daily-logs` |  | `create_daily_log_daily_logs_post` | Bearer |
| `DELETE` | `/daily-logs/{log_id}` |  | `delete_daily_log_daily_logs__log_id__delete` | Bearer |
| `GET` | `/daily-logs/{log_id}` |  | `get_daily_log_daily_logs__log_id__get` | Bearer |
| `PUT` | `/daily-logs/{log_id}` |  | `update_daily_log_daily_logs__log_id__put` | Bearer |
| `GET` | `/health` |  | `health_health_get` | Not indicated |
| `GET` | `/meta` |  | `meta_meta_get` | Not indicated |
| `GET` | `/summary/daily` |  | `daily_summary_summary_daily_get` | Bearer |
| `GET` | `/summary/range` |  | `range_summary_summary_range_get` | Bearer |
| `GET` | `/workers` |  | `get_all_workers_workers_get` | Bearer |
| `POST` | `/workers` |  | `create_worker_workers_post` | Bearer |
| `DELETE` | `/workers/{worker_id}` |  | `delete_worker_workers__worker_id__delete` | Bearer |
| `GET` | `/workers/{worker_id}` |  | `get_worker_workers__worker_id__get` | Bearer |
| `PUT` | `/workers/{worker_id}` |  | `update_worker_workers__worker_id__put` | Bearer |

### love-ai

| Method | Path | Tag | Operation ID | OpenAPI auth |
|---|---|---|---|---|
| `GET` | `/` |  | `root__get` | Not indicated |
| `GET` | `/api/ai/health` | AI Insights | `health_api_ai_health_get` | Bearer |
| `GET` | `/api/ai/insights/dashboard` | AI Insights | `dashboard_insights_api_ai_insights_dashboard_get` | Bearer |
| `GET` | `/api/ai/insights/expenses` | AI Insights | `expense_insights_api_ai_insights_expenses_get` | Bearer |
| `GET` | `/api/ai/insights/payroll-risk` | AI Insights | `payroll_risk_insights_api_ai_insights_payroll_risk_get` | Bearer |
| `POST` | `/api/ai/insights/query` | AI Insights | `custom_query_api_ai_insights_query_post` | Bearer |
| `GET` | `/api/ai/insights/revenue` | AI Insights | `revenue_insights_api_ai_insights_revenue_get` | Bearer |
| `GET` | `/api/ai/insights/salary` | AI Insights | `salary_insights_api_ai_insights_salary_get` | Bearer |
| `GET` | `/api/health` |  | `health_api_health_get` | Not indicated |

