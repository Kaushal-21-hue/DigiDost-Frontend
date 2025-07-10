// Bill payments page
const BillPaymentsPage = () => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.billPayments}</h2>
      <div className="space-y-4">
        {bills.map((bill) => (
          <div key={bill.id} className="border-2 border-gray-100 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{bill.type}</h3>
                <p className="text-gray-600">Due: {bill.due}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-800">{bill.amount}</p>
                <button
                  onClick={() => handleBillPayment(bill.id)}
                  className="mt-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium"
                >
                  {t.payNow}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default BillPaymentsPage;
