import AppFooter from '@/components/common/AppFooter.jsx';
import styles from './MainLayout.module.css';

export default function MainLayout( { panel, view, header, navigation, children } ) {
  return (
    <main className={ 'app palette-app ' + styles.root + ' ' + ( panel ? 'panel ' + styles.panel : 'editor ' + styles.editor ) } data-view={ view }>
      { header }
      { navigation }
      { children }
      <AppFooter />
    </main>
  );
}
