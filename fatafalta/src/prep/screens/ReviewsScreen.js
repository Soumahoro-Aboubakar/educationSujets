import Pressable from '../../components/ui/FeedbackPressable';
import { useOpenSubscription } from '../../hooks/useAccountLink';
import { useTheme, createThemedStyles } from '../../theme/ThemeProvider';
import { useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react-native';
import Text from '../../components/ui/Text';
import core from '../shared/prepCore';
import { getExercise, getProgramme, programmeModules, useContentGeneration } from '../content';
import usePrep, { todayKey, useProgress, useRights } from '../store';
import { type } from '../theme';
import { haptic } from '../feedback';
import { GoldSwash, PaperStack, PrepButton, PressScale } from '../ui/primitives';
import { LinearGradient } from 'expo-linear-gradient';
import { CopyMargin } from '../components/StudyPresentation';
import { HomeChevron } from '../components/HomePresentation';
import { ErrorNotebook } from '../ui/Illustrations';
import BottomSheet from '../ui/BottomSheet';
import { LockedSheet } from '../components/Sheets';
import { sessionParams } from './SessionScreen';
import { useQuery } from '@tanstack/react-query';
import { needsServerGrading } from '../contentRepo';
import prepApi from '../api';

const describeAnswerUnsafe = (ex, cle) => {
  const c = ex.contenu;
  switch (ex.type) {
    case 'qcm': return (cle.ids || []).map((id) => c.options.find((o) => o.id === id)?.texte).join(' · ');
    case 'entourer': return (cle.ids || []).map((id) => c.elements.find((o) => o.id === id)?.texte).join(' · ');
    case 'surligner': return (cle.ids || []).map((id) => c.segments.find((o) => o.id === id)?.texte).join(' ');
    case 'vraiFaux': return c.affirmations.map((a) => `${cle.valeurs[a.id] ? 'Vrai' : 'Faux'} — ${a.texte}`).join('\n');
    case 'glisser': return Object.values(cle.trous).map((ids) => c.etiquettes.find((e) => e.id === ids[0])?.texte).join(' · ');
    case 'ordre': return cle.ordre.map((id, i) => `${i + 1}. ${c.elements.find((e) => e.id === id)?.texte}`).join('\n');
    case 'relier': return Object.entries(cle.paires).map(([g, d]) => `${c.gauche.find((x) => x.id === g)?.texte} → ${c.droite.find((x) => x.id === d)?.texte}`).join('\n');
    case 'classer': return c.categories.map((k) => `${k.nom} : ${c.cartes.filter((x) => cle.cartes[x.id] === k.id).map((x) => x.texte).join(', ')}`).join('\n');
    case 'numerique': return `${String(cle.valeur).replace('.', ',')}${c.unite ? ` ${c.unite}` : ''}`;
    default: return '';
  }
};
/** Bonne réponse lisible ; '' si la clé manque ou ne correspond pas au contenu (jamais de plantage). */
const describeAnswer = (ex, cle) => {
  if (!ex?.contenu || !cle) return '';
  try { return describeAnswerUnsafe(ex, cle) || ''; } catch { return ''; }
};

/**
 * Correction d'une fiche d'erreur. Les modules téléchargés n'ont pas la clé sur l'appareil
 * (needsServerGrading) : elle est demandée au serveur, qui ne la rend qu'après une tentative.
 */
const useFicheCorrection = (exercice) => {
  const local = Boolean(exercice) && !needsServerGrading(exercice);
  const query = useQuery({
    queryKey: ['prep', 'correction', exercice?.code],
    queryFn: () => prepApi.correction(exercice.code),
    enabled: Boolean(exercice) && !local,
    staleTime: Infinity,
    gcTime: 30 * 60 * 1000,
    retry: 1,
  });
  if (!exercice) return { status: 'idle' };
  if (local) return { status: 'ready', cle: exercice.cle, explication: exercice.explication, raisonnement: exercice.raisonnement };
  if (query.data) return { status: 'ready', cle: query.data.cle, explication: query.data.explication, raisonnement: query.data.raisonnement };
  return { status: query.isError ? 'error' : 'loading', retry: query.refetch, retrying: query.isFetching };
};

/** E29 — Révisions du jour / Cahier d'erreurs, E30 — Fiche d'erreur. */
const ReviewsScreen = ({ navigation, route }) => {
  const subscription = useOpenSubscription(navigation);
  useContentGeneration(); // redessine à l'arrivée d'une nouvelle publication
  const { brand, subjectTint, colors, theme } = useTheme();
  const { styles } = useStyles();
  const insets = useSafeAreaInsets();
  const programmeCode = route.params.programme;
  const programme = getProgramme(programmeCode);
  const etat = useProgress(programmeCode);
  const versions = usePrep((s) => s.prefs.versions);
  const rights = useRights();
  const [tab, setTab] = useState(route.params.onglet === 'cahier' ? 'cahier' : 'jour');
  const [chip, setChip] = useState('Toutes');
  const [fiche, setFiche] = useState(null);
  const [locked, setLocked] = useState(false);
  const correction = useFicheCorrection(fiche?.found?.exercice);
  const answer = correction.status === 'ready' ? describeAnswer(fiche?.found?.exercice, correction.cle) : '';

  const today = todayKey();
  const due = core.dueReviews(etat, today);
  const modules = programmeModules(programme);
  const matiereOf = (moduleCode) => modules.find((m) => m.code === moduleCode);
  const erreurs = Object.entries(etat.erreurs || {}).map(([code, e]) => ({ code, ...e, found: getExercise(code, versions) })).filter((e) => e.found);
  const filtered = erreurs.filter((e) => chip === 'Toutes' || matiereOf(e.found.module.code)?.matiere === chip);
  const groups = useMemo(() => {
    const g = {};
    filtered.forEach((e) => { const k = e.found.module.titre; (g[k] = g[k] || []).push(e); });
    return Object.entries(g);
  }, [filtered]);
  const parMatiere = programme.matieres.map((m) => ({ nom: m.nom, teinte: m.teinte, n: due.codes.filter((c) => matiereOf(getExercise(c)?.module.code)?.matiere === m.nom).length })).filter((m) => m.n);

  const switchTab = (t) => { setTab(t); };
  const start = (codes) => {
    if (!rights.peutEtudier) { setLocked(true); return; }
    navigation.navigate('PrepSession', sessionParams.revision(programmeCode, core.seededShuffle(codes, `${today}:${codes.length}`)));
  };
  const ago = (d) => {
    if (!d) return '';
    const days = Math.round((new Date(`${today}T00:00:00Z`) - new Date(`${d}T00:00:00Z`)) / 864e5);
    return days <= 0 ? 'aujourd’hui' : days === 1 ? 'hier' : `il y a ${days} j`;
  };

  return (
    <PaperStack header={(
      <View style={styles.stackHeader}>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Retour" hitSlop={6} style={styles.roundOnInk}><ArrowLeft size={20} color={brand.onInk} /></Pressable>
        <View style={{ width: 44 }} />
      </View>
    )}>
      <ScrollView contentContainerStyle={{ paddingTop: 24, paddingHorizontal: 24, paddingBottom: Math.max(insets.bottom, 20) }} showsVerticalScrollIndicator={false}>
        <Text variant="title" style={styles.ink} accessibilityRole="header">À réviser</Text>
        <GoldSwash width={96} style={{ marginTop: 2 }} />
        <View accessibilityRole="tablist" style={styles.tabs}>
          {[['jour', `Aujourd’hui · ${due.total}`], ['cahier', `Cahier d’erreurs · ${erreurs.length}`]].map(([key, label]) => (
            <PressScale key={key} accessibilityRole="tab" accessibilityState={{ selected: tab === key }} onPress={() => switchTab(key)} style={[styles.tab, tab === key && styles.tabOn]}>
              <Text variant="bodyMedium" style={{ color: tab === key ? brand.burgundy : brand.inkSoft }}>{label}</Text>
            </PressScale>
          ))}
        </View>

        {tab === 'jour' ? (
          due.total ? (
            <View style={{ gap: 18 }}>
              <View style={styles.hero}>
                <CopyMargin style={{ left: 14, top: 20, bottom: 20 }} />
                <Text variant="h2" style={styles.ink}>{`${due.codes.length} question${due.codes.length > 1 ? 's' : ''} à retrouver`}</Text>
                <Text variant="body" style={styles.muted}>{`Environ ${Math.max(2, Math.round(due.codes.length * 0.7))} min pour consolider tes acquis.`}</Text>
              </View>
              {parMatiere.map((m) => (
                <View key={m.nom} style={styles.subjectRow}>
                  <View style={styles.between}><Text variant="caption" style={styles.ink}>{m.nom}</Text><Text variant="caption" style={[styles.muted, type.tabular]}>{m.n}</Text></View>
                  <View style={styles.bar}><View style={[styles.barFill, { width: `${(100 * m.n) / due.codes.length}%`, backgroundColor: subjectTint(m.teinte).tint }]} /></View>
                </View>
              ))}
              <Text variant="caption" style={styles.muted}>Les questions reviennent après 1, 3, 7 et 14 jours.</Text>
              <PrepButton title="Commencer mes révisions" icon={Play} onPress={() => start(due.codes)} accessibilityLabel={`Lancer ${due.codes.length} révisions`} />
            </View>
          ) : (
            <View style={styles.empty}><ErrorNotebook /><Text variant="h3" style={styles.ink}>Tout est à jour</Text><Text variant="body" style={[styles.muted, { textAlign: 'center' }]}>Aucune révision prévue aujourd’hui. Continue comme ça.</Text></View>
          )
        ) : erreurs.length ? (
          <View style={{ gap: 14 }}>
            <Text variant="body" style={styles.muted}>Ouvre une erreur pour comprendre la correction. Choisis une matière pour cibler ta révision.</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {['Toutes', ...programme.matieres.map((m) => m.nom)].map((m) => (
                <Pressable key={m} accessibilityRole="button" accessibilityLabel={`Filtrer : ${m}`} onPress={() => { haptic.select(); setChip(m); }} style={[styles.chip, chip === m && styles.chipOn]} accessibilityState={{ selected: chip === m }}>
                  <Text variant="caption" style={[styles.muted, chip === m && { color: brand.onInk }]}>{m}</Text>
                </Pressable>
              ))}
            </ScrollView>
            {!filtered.length ? <View style={styles.empty}><Text variant="h3" style={styles.ink}>Aucune erreur dans cette matière</Text><Text variant="body" style={[styles.muted, { textAlign: 'center' }]}>Choisis une autre matière ou « Toutes » pour retrouver tes erreurs.</Text></View> : null}
            {groups.map(([titre, list]) => (
              <View key={titre} style={{ gap: 8 }}>
                <CopyMargin style={{ left: -12 }} />
                <Text variant="h3" style={[styles.ink, { marginTop: 6 }]}>{titre}</Text>
                {list.map((e, i) => (
                  <View key={e.code}>
                    <PressScale onPress={() => setFiche(e)} style={styles.errRow} accessibilityLabel={`${e.found.exercice.consigne}, ratée ${e.rates} fois`}>
                      <View style={styles.errIcon}><RotateCcw size={16} color={colors.error} /></View>
                      <View style={{ flex: 1 }}>
                        <Text variant="bodyMedium" style={styles.ink}>{e.found.exercice.consigne}</Text>
                        <Text variant="caption" style={styles.muted}>{`Ratée ${e.rates} fois · ${ago(e.derniereTentative)}`}</Text>
                      </View>
                      <View style={styles.dots}>{[0, 1].map((k) => <View key={k} style={[styles.dot, k < (e.reussites || 0) && styles.dotOn]} />)}</View><HomeChevron />
                    </PressScale>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.empty}><ErrorNotebook /><Text variant="h3" style={styles.ink}>Aucune erreur pour l’instant</Text><Text variant="body" style={[styles.muted, { textAlign: 'center' }]}>Continue comme ça.</Text></View>
        )}
      </ScrollView>
      {tab === 'cahier' && filtered.length ? (
        <View style={[styles.sticky, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
          <LinearGradient colors={[theme.brand.paperTransparent, brand.paper]} style={StyleSheet.absoluteFill} pointerEvents="none" />
          <PrepButton title="Réviser mes erreurs" iconLeft={RotateCcw} onPress={() => start(filtered.map((e) => e.code).slice(0, 20))} />
        </View>
      ) : null}

      <BottomSheet visible={Boolean(fiche)} onClose={() => setFiche(null)} maxHeight={0.88} footer={fiche ? <PrepButton title="Réessayer maintenant" onPress={() => { const c = fiche.code; setFiche(null); start([c]); }} /> : null}>
        {fiche ? (
          <View style={{ gap: 12 }}>
            <Text variant="h3" style={styles.ink}>{fiche.found.exercice.consigne}</Text>
            {correction.status === 'loading' ? (
              <View style={[styles.answerBox, styles.answerPending]} accessibilityLiveRegion="polite">
                <ActivityIndicator color={brand.burgundy} />
                <Text variant="body" style={styles.muted}>Chargement de la correction…</Text>
              </View>
            ) : null}
            {correction.status === 'error' ? (
              <View style={styles.offlineBox}>
                <Text variant="body" style={styles.ink}>La correction de cet exercice s’affiche en ligne. Vérifie ta connexion internet, puis réessaie.</Text>
                <PrepButton title="Réessayer" variant="link" iconLeft={RotateCcw} loading={correction.retrying} onPress={() => correction.retry()} />
              </View>
            ) : null}
            {answer ? (
              <View style={styles.answerBox}>
                <Text variant="h3" style={{ color: colors.success }}>Bonne réponse</Text>
                <Text variant="body" style={styles.ink}>{answer}</Text>
              </View>
            ) : null}
            {correction.status === 'ready' && correction.explication ? <Text variant="body" style={styles.ink}>{correction.explication}</Text> : null}
            {fiche.found.exercice.miniCours?.corps ? (
              <View style={styles.retain}>
                {fiche.found.exercice.miniCours.titre ? <Text variant="h3" style={{ color: brand.goldInk }}>{fiche.found.exercice.miniCours.titre}</Text> : null}
                <Text variant="body" style={styles.ink}>{fiche.found.exercice.miniCours.corps}</Text>
              </View>
            ) : null}
            {correction.status === 'ready' && correction.raisonnement?.reference ? (
              <View style={{ gap: 4 }}>
                <Text variant="h3" style={styles.ink}>Raisonnement de référence</Text>
                <Text variant="body" style={styles.ink}>{correction.raisonnement.reference}</Text>
              </View>
            ) : null}
            <Text variant="caption" style={styles.muted}>{`Ratée ${fiche.rates} fois · dernière tentative ${ago(fiche.derniereTentative)}`}</Text>
          </View>
        ) : null}
      </BottomSheet>
      <LockedSheet visible={locked} onClose={() => setLocked(false)} message="Les fiches restent consultables ; les sessions de révision sont réservées aux abonnés après l’essai." onSubscribe={() => { setLocked(false); subscription.go(); }} />
    </PaperStack>
  );
};

export default ReviewsScreen;

const useStyles = createThemedStyles(({ brand, colors }) => {
  const styles = StyleSheet.create({

    ink: { color: brand.ink },
    muted: { color: brand.inkSoft },

    between: { flexDirection: 'row', justifyContent: 'space-between' },
    stackHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 6, minHeight: 50 },
    roundOnInk: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.16)' },
    tabs: { marginVertical: 20, gap: 8, flexDirection: 'row', flexWrap: 'wrap' },
    tab: { minHeight: 48, flexGrow: 1, justifyContent: 'center', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: brand.lineStrong },
    tabOn: { backgroundColor: brand.burgundyWash, borderColor: brand.burgundy },
    hero: { gap: 8, paddingLeft: 32, paddingRight: 20, paddingVertical: 24, backgroundColor: brand.sheet, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, borderColor: brand.lineStrong },
    subjectRow: { gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: brand.line },
    bar: { height: 6, borderRadius: 3, backgroundColor: brand.line, overflow: 'hidden' },
    barFill: { height: 6, borderRadius: 3 },
    empty: { alignItems: 'center', gap: 10, marginTop: 30 },
    chip: { minHeight: 44, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 19, justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: brand.lineStrong, backgroundColor: brand.sheet },
    chipOn: { backgroundColor: brand.burgundySolid, borderColor: brand.burgundy },
    errRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: brand.line },
    errIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.errorWash },
    dots: { flexDirection: 'row', gap: 4 },
    dot: { width: 8, height: 8, borderRadius: 4, borderWidth: 1, borderColor: colors.success },
    dotOn: { backgroundColor: colors.successSolid },
    sticky: { paddingHorizontal: 24, paddingTop: 24 },
    answerBox: { padding: 16, borderRadius: 16, backgroundColor: colors.successWash, gap: 6 },
    answerPending: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: brand.sheet },
    offlineBox: { padding: 16, borderRadius: 16, gap: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: brand.lineStrong, backgroundColor: brand.sheet },
    retain: { paddingVertical: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: brand.line, gap: 8 },
  });
  return { styles };
});
