import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import {
    Box,
    Button,
    Grid,
    TextField,
    MenuItem,
    Typography,
    Paper,
} from '@mui/material';

const companySchema = yup.object({
    arabic_name: yup.string().required('اسم الشركة بالعربية مطلوب'),
    english_name: yup.string(),
    commercial_register: yup.string().required('السجل التجاري مطلوب'),
    tax_number: yup.string(),
    country: yup.string().default('السعودية'),
    city: yup.string().required('المدينة مطلوبة'),
    address_arabic: yup.string(),
    address_english: yup.string(),
    phone: yup.string().matches(/^[0-9+\-\s()]*$/, 'رقم الهاتف غير صالح'),
    email: yup.string().email('البريد الإلكتروني غير صالح'),
    website: yup.string().url('الموقع الإلكتروني غير صالح'),
    industry: yup.string(),
    contact_person_arabic: yup.string().required('اسم جهة الاتصال بالعربية مطلوب'),
    contact_person_english: yup.string(),
    notes_arabic: yup.string(),
    notes_english: yup.string(),
});

const CompanyForm = ({ initialData, onSubmit, onCancel, loading = false }) => {
    const { t } = useTranslation();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(companySchema),
        defaultValues: initialData || {
            country: 'السعودية',
        },
    });

    const arabicCountries = [
        'السعودية',
        'الإمارات',
        'قطر',
        'الكويت',
        'عمان',
        'البحرين',
        'مصر',
        'الأردن',
        'لبنان',
        'المغرب',
        'الجزائر',
        'تونس',
        'السودان',
        'العراق',
        'اليمن',
    ];

    const industries = [
        'التجارة',
        'الصناعة',
        'المقاولات',
        'العقارات',
        'النقل',
        'السياحة',
        'التكنولوجيا',
        'الخدمات',
        'الصحة',
        'التعليم',
        'الزراعة',
        'البنوك',
        'التأمين',
        'أخرى',
    ];

    const handleFormSubmit = (data) => {
        onSubmit(data);
    };

    return (
        <Paper sx={{ p: 3 }}>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom>
                            {initialData ? t('edit_company') : t('add_company')}
                        </Typography>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('company_name_arabic')}
                            {...register('arabic_name')}
                            error={!!errors.arabic_name}
                            helperText={errors.arabic_name?.message}
                            required
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('company_name_english')}
                            {...register('english_name')}
                            error={!!errors.english_name}
                            helperText={errors.english_name?.message}
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('commercial_register')}
                            {...register('commercial_register')}
                            error={!!errors.commercial_register}
                            helperText={errors.commercial_register?.message}
                            required
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('tax_number')}
                            {...register('tax_number')}
                            error={!!errors.tax_number}
                            helperText={errors.tax_number?.message}
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            select
                            label={t('country')}
                            {...register('country')}
                            defaultValue="السعودية"
                            fullWidth
                            disabled={loading}
                            error={!!errors.country}
                            helperText={errors.country?.message}
                        >
                            {arabicCountries.map((country) => (
                                <MenuItem key={country} value={country}>
                                    {country}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('city')}
                            {...register('city')}
                            error={!!errors.city}
                            helperText={errors.city?.message}
                            required
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('address_arabic')}
                            {...register('address_arabic')}
                            multiline
                            rows={2}
                            fullWidth
                            disabled={loading}
                            error={!!errors.address_arabic}
                            helperText={errors.address_arabic?.message}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('address_english')}
                            {...register('address_english')}
                            multiline
                            rows={2}
                            fullWidth
                            disabled={loading}
                            error={!!errors.address_english}
                            helperText={errors.address_english?.message}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('phone')}
                            {...register('phone')}
                            error={!!errors.phone}
                            helperText={errors.phone?.message}
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('email')}
                            type="email"
                            {...register('email')}
                            error={!!errors.email}
                            helperText={errors.email?.message}
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('website')}
                            {...register('website')}
                            error={!!errors.website}
                            helperText={errors.website?.message}
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            select
                            label={t('industry')}
                            {...register('industry')}
                            fullWidth
                            disabled={loading}
                            error={!!errors.industry}
                            helperText={errors.industry?.message}
                        >
                            <MenuItem value="">
                                <em>اختر المجال</em>
                            </MenuItem>
                            {industries.map((industry) => (
                                <MenuItem key={industry} value={industry}>
                                    {industry}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('contact_person_arabic')}
                            {...register('contact_person_arabic')}
                            error={!!errors.contact_person_arabic}
                            helperText={errors.contact_person_arabic?.message}
                            required
                            fullWidth
                            disabled={loading}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('contact_person_english')}
                            {...register('contact_person_english')}
                            fullWidth
                            disabled={loading}
                            error={!!errors.contact_person_english}
                            helperText={errors.contact_person_english?.message}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('notes_arabic')}
                            {...register('notes_arabic')}
                            multiline
                            rows={3}
                            fullWidth
                            disabled={loading}
                            error={!!errors.notes_arabic}
                            helperText={errors.notes_arabic?.message}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <TextField
                            label={t('notes_english')}
                            {...register('notes_english')}
                            multiline
                            rows={3}
                            fullWidth
                            disabled={loading}
                            error={!!errors.notes_english}
                            helperText={errors.notes_english?.message}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                            <Button 
                                onClick={onCancel} 
                                disabled={loading}
                                variant="outlined"
                            >
                                {t('cancel')}
                            </Button>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading}
                                sx={{ minWidth: 100 }}
                            >
                                {loading ? 'جاري الحفظ...' : t('save')}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </form>
        </Paper>
    );
};

export default CompanyForm;