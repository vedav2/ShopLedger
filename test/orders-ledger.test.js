'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var dates = require('../lib/dates');
var ledger = require('../lib/ledger');
var orders = require('../lib/orders');

test('orders use chronological dates and settlements validate numeric amounts', function () {
  var db = { orders: [
    { id: 1004, date: '30/01/2022' },
    { id: 1001, date: '28/12/2021' },
    { id: 1008, date: '15/03/2022' }
  ] };

  assert.deepEqual(orders.list(db, {}).map(function (order) { return order.id; }), [1008, 1004, 1001]);
  assert.deepEqual(orders.list(db, { from: '2022-01-01', to: '2022-02-28' }).map(function (order) { return order.id; }), [1004]);
  assert.equal(dates.normalizeDateKey('15/03/2022'), '2022-03-15');

  var customer = {
    id: 1,
    name: 'Meera Joshi',
    openingBalance: 450,
    totalBilled: 1982.01,
    totalSettled: 1200
  };
  var ledgerDb = { customers: [customer], settlements: [], nextSettlementId: 1 };
  var settlement = ledger.recordSettlement(ledgerDb, 1, '500', 'cash', 'Payment');

  assert.equal(settlement.ok, true);
  assert.equal(customer.totalSettled, 1700);
  assert.equal(customer.balance, 732.01);
  assert.equal(ledger.recordSettlement(ledgerDb, 1, 'not-a-number', 'cash', '').ok, false);
  assert.equal(ledger.recordSettlement(ledgerDb, 1, '', 'cash', '').ok, false);
  assert.equal(ledger.recordSettlement(ledgerDb, 1, '-1', 'cash', '').ok, false);
});
