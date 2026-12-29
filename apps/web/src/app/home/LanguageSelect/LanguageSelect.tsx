import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import * as React from 'react';
import { startTransition, useOptimistic } from 'react';

import { useLocale, useSetLocale } from '#app/_i18n';

import styles from './LanguageSelect.module.scss';

const languages = [
  { code: 'ja', label: '日本語' },
  { code: 'en', label: 'English' },
  { code: 'zh-CN', label: '简体中文' },
] as const;

export const LanguageSelect: React.FC = () => {
  const [, current] = useLocale();
  const { setCurrentLocale } = useSetLocale();

  const [optimisticCurrent, setOptimisticCurrent] = useOptimistic(current);

  const handleChange = (value: string) => {
    startTransition(() => {
      setOptimisticCurrent(value);

      startTransition(() => {
        setCurrentLocale(value);
      });
    });
  };

  return (
    <div className={styles.root}>
      <RadioGroup
        className={styles.row}
        value={optimisticCurrent}
        onValueChange={(value) => {
          if (typeof value === 'string') {
            handleChange(value);
          }
        }}
        aria-label="Language"
      >
        {languages.map(({ code, label }) => (
          <Radio.Root
            key={code}
            value={code}
            nativeButton
            render={<button type="button" />}
            className={styles.option}
          >
            {label}
          </Radio.Root>
        ))}
      </RadioGroup>
    </div>
  );
};
