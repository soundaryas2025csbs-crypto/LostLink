import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { reportSchema } from '../validation/reportSchema'
import { createReport, getReport, updateReport } from '../lib/reports'

const ReportItem = () => {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const reportId = searchParams.get('id')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      itemName: '',
      description: '',
      location: '',
      date: '',
      type: '',
      contact: ''
    }
  })

  useEffect(() => {
    if (!reportId) return

    getReport(reportId)
      .then((report) => reset(report))
      .catch(() => setError('Could not load this report for editing.'))
  }, [reportId, reset])

  const onSubmit = async (report) => {
    setSaving(true)
    setError('')
    try {
      if (reportId) {
        await updateReport(reportId, report)
      } else {
        await createReport(report)
      }
      setSubmitted(true)
      if (!reportId) reset()
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Could not save the report. Check that the API and database are running.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h2 className="page-title">{reportId ? 'Edit Report' : 'Report an Item'}</h2>
      <p className="page-description">
        Report a lost or found item here.
      </p>

      {submitted && (
        <p className="success-message" role="status">
          Your item report was submitted successfully.
        </p>
      )}
      {error && <p className="api-error" role="alert">{error}</p>}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setSubmitted(false)}
        className="report-form"
        noValidate
      >
        <label htmlFor="itemName">Item Name</label>
        <input
          id="itemName"
          type="text"
          aria-required="true"
          aria-invalid={Boolean(errors.itemName)}
          aria-describedby="itemName-error"
          {...register('itemName')}
        />
        <p className="error" id="itemName-error" role="alert">
          {errors.itemName?.message}
        </p>

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          aria-required="true"
          aria-invalid={Boolean(errors.description)}
          aria-describedby="description-error"
          {...register('description')}
        />
        <p className="error" id="description-error" role="alert">
          {errors.description?.message}
        </p>

        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          aria-required="true"
          aria-invalid={Boolean(errors.location)}
          aria-describedby="location-error"
          {...register('location')}
        />
        <p className="error" id="location-error" role="alert">
          {errors.location?.message}
        </p>

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          aria-required="true"
          aria-invalid={Boolean(errors.date)}
          aria-describedby="date-error"
          {...register('date')}
        />
        <p className="error" id="date-error" role="alert">
          {errors.date?.message}
        </p>

        <label htmlFor="type">Report Type</label>
        <select
          id="type"
          aria-required="true"
          aria-invalid={Boolean(errors.type)}
          aria-describedby="type-error"
          {...register('type')}
        >
          <option value="">Select Lost or Found</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
        <p className="error" id="type-error" role="alert">
          {errors.type?.message}
        </p>

        <label htmlFor="contact">Contact Number</label>
        <input
          id="contact"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          aria-required="true"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby="contact-error"
          {...register('contact')}
        />
        <p className="error" id="contact-error" role="alert">
          {errors.contact?.message}
        </p>

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : reportId ? 'Save Changes' : 'Submit Report'}
        </button>
        {reportId && (
          <button className="secondary-button" type="button" onClick={() => navigate('/my-reports')}>
            Cancel
          </button>
        )}
      </form>
    </div>
  )
}

export default ReportItem