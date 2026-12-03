'use client';
import { useState } from 'react';
import { Calendar, LocaleProvider, Pagination, SegmentedControl, Slider, Switch, Tabs } from '@fruit-labs/design';
import { Preview } from './Preview';

const arabic = {
  'Previous month': 'الشهر السابق',
  'Next month': 'الشهر التالي',
  'Previous page': 'الصفحة السابقة',
  'Next page': 'الصفحة التالية',
  'Page {n}': 'الصفحة {n}',
  Pagination: 'ترقيم الصفحات',
};

export function RtlDemo() {
  const [lang, setLang] = useState('ar');
  const ar = lang === 'ar';
  return (
    <>
      <SegmentedControl label="Language" value={lang} onChange={setLang} options={[{ value: 'ar', label: 'العربية' }, { value: 'en', label: 'English' }]} />
      <div className="rtl-demo">
        <Preview>
          <LocaleProvider locale={lang} dir={ar ? 'rtl' : 'ltr'} messages={ar ? arabic : undefined}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 360 }}>
              <Tabs key={lang} tabs={ar ? ['نظرة عامة', 'النشاط', 'الإعدادات'] : ['Overview', 'Activity', 'Settings']} />
              <Switch label={ar ? 'الإشعارات' : 'Notifications'} showLabel defaultChecked />
              <Slider label={ar ? 'الصوت' : 'Volume'} defaultValue={30} />
              <Calendar defaultValue={new Date(2026, 0, 15)} />
              <Pagination pageCount={5} defaultPage={2} />
            </div>
          </LocaleProvider>
        </Preview>
      </div>
    </>
  );
}
