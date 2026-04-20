import '../styles/invoice.css'

const LineItemRow = ({ index, register, watch, remove }) => {
  const qty = watch(`lineItems.${index}.quantity`)
  const rate = watch(`lineItems.${index}.rate`)
  const amount = (parseFloat(qty) || 0) * (parseFloat(rate) || 0)

  return (
    <div className="line-item-row">
      <input {...register(`lineItems.${index}.description`)} placeholder="Description" />
      <input {...register(`lineItems.${index}.quantity`)} type="number" placeholder="Qty" />
      <input {...register(`lineItems.${index}.rate`)} type="number" placeholder="Rate" />
      <span className="line-item-amount">₹{amount.toFixed(2)}</span>
      <button type="button" className="remove-btn" onClick={() => remove(index)}>×</button>
    </div>
  )
}

export default LineItemRow