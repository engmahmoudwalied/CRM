import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';
import moment from 'moment-hijri';

const HijriDate = () => {
    const [hijriDate, setHijriDate] = useState('');
    const [gregorianDate, setGregorianDate] = useState('');

    useEffect(() => {
        updateDates();
        const interval = setInterval(updateDates, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);

    const updateDates = () => {
        const now = new Date();
        const hijri = moment(now).format('iYYYY/iMM/iDD');
        const gregorian = now.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        
        setHijriDate(hijri);
        setGregorianDate(gregorian);
    };

    const hijriMonthNames = {
        '01': 'محرم',
        '02': 'صفر',
        '03': 'ربيع الأول',
        '04': 'ربيع الآخر',
        '05': 'جمادى الأولى',
        '06': 'جمادى الآخرة',
        '07': 'رجب',
        '08': 'شعبان',
        '09': 'رمضان',
        '10': 'شوال',
        '11': 'ذو القعدة',
        '12': 'ذو الحجة',
    };

    const formatHijriDate = (date) => {
        if (!date) return '';
        const [year, month, day] = date.split('/');
        const monthName = hijriMonthNames[month] || month;
        return `${day} ${monthName} ${year} هـ`;
    };

    return (
        <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <CalendarIcon color="primary" />
            <Box>
                <Typography variant="body2" color="textSecondary">
                    التاريخ الهجري
                </Typography>
                <Typography variant="h6">
                    {formatHijriDate(hijriDate)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    {gregorianDate}
                </Typography>
            </Box>
        </Paper>
    );
};

export default HijriDate;