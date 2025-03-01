// app/podcast/page.jsx
import RamadanPodcasts from './RamadanPodcasts';

export const metadata = {
    title: 'Ramadan Podcasts - Daily Reflections',
    description: 'Listen to our daily Ramadan podcast series with spiritual insights and practical wisdom throughout the holy month.',
};

export default function PodcastPage() {
    return <RamadanPodcasts />;
}