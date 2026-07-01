import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BirdCategoryCard } from '@/components/cards/BirdCategoryCard';
import { TourCard } from '@/components/cards/TourCard';
import { ReviewCard } from '@/components/cards/ReviewCard';
import { Button } from '@/components/buttons/Button';
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { HomeHero } from '@/components/sections/HomeHero';
import { HowWeWorkSection } from '@/components/sections/HowWeWorkSection';
import { CTABanner } from '@/components/ui/CTABanner';
import { HomeSection } from '@/components/ui/HomeSection';
import { ImageCarousel } from '@/components/ui/ImageCarousel';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ABOUT, EXPEDITION_SLIDES, FAQ, HOME_CONTENT, HOW_WE_WORK, REVIEWS } from '@/data';
import { getAllTours } from '@/hooks/useWebsiteData';
import { ROUTES } from '@/navigation/routes';

export default function HomeScreen() {
  const featuredTours = getAllTours().slice(0, 4);

  return (
    <SafeAreaView className="flex-1 bg-surface-muted" edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <HomeHero />

        <HomeSection>
          {HOME_CONTENT.intro.map((paragraph) => (
            <Text key={paragraph.slice(0, 32)} className="text-[15px] leading-7 text-ink-muted">
              {paragraph}
            </Text>
          ))}
        </HomeSection>

        <HomeSection muted>
          <SectionHeader
            label="Expeditions"
            title="Island birding highlights"
            subtitle="Guided tours with Mr. Arun Singh and guests — forest walks, wetlands, and coastal habitats across the Andamans."
          />
          <ImageCarousel slides={EXPEDITION_SLIDES} height={300} />
          <Text className="mt-4 text-[15px] leading-7 text-ink-muted">{HOME_CONTENT.expeditionsTitle}</Text>
        </HomeSection>

        <HomeSection>
          <SectionHeader
            label="Target species"
            title="Birds of the Andamans"
            subtitle="Endemic, regional specialties, and migratory species across island habitats."
            actionLabel="Browse all birds"
            onAction={() => router.push(ROUTES.birdsOfAndaman)}
          />
          <View className="gap-4">
            {HOME_CONTENT.birdCategories.map((category) => (
              <BirdCategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                description={category.description}
                image={category.image}
              />
            ))}
          </View>
        </HomeSection>

        <HomeSection muted>
          <SectionHeader
            label="Tours"
            title="Popular expeditions"
            subtitle="Handcrafted day trips and multi-day birding tours across the archipelago."
            actionLabel="View all tours"
            onAction={() => router.push(ROUTES.birdTours)}
          />
          <View className="gap-4">
            {featuredTours.map((tour) => (
              <TourCard
                key={tour.slug}
                title={tour.title ?? tour.cardTitle ?? tour.heading ?? tour.slug}
                subtitle={tour.subtitle}
                image={tour.image}
                badge={tour.badge}
                duration={tour.duration ?? tour.startTime}
                location={tour.location}
                tags={tour.tags}
                onPress={() => router.push(ROUTES.tourDetail(tour.slug))}
              />
            ))}
          </View>
        </HomeSection>

        <HomeSection>
          <SectionHeader
            label="Process"
            title={HOME_CONTENT.howWeWorkTitle}
            subtitle={HOME_CONTENT.howWeWorkSubtitle}
          />
          <HowWeWorkSection steps={HOW_WE_WORK} />
        </HomeSection>

        <HomeSection muted>
          <SectionHeader label="Your guide" title={HOME_CONTENT.aboutPreviewTitle} />
          <AboutPreviewSection
            title={HOME_CONTENT.aboutPreviewTitle}
            subtitle={HOME_CONTENT.aboutPreviewSubtitle}
            excerpt={ABOUT.meetGuideDesc}
            founderImage={ABOUT.founderImage}
            founderRole={ABOUT.founderRole}
            stats={ABOUT.stats}
          />
        </HomeSection>

        <HomeSection>
          <SectionHeader
            label="Testimonials"
            title="Guest reviews"
            subtitle="Real feedback from birders who toured with Mr. Arun Singh."
            actionLabel="All reviews"
            onAction={() => router.push(ROUTES.reviews)}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
            <View className="flex-row gap-3 px-1 pb-1">
              {REVIEWS.map((review) => (
                <ReviewCard
                  key={review.name}
                  name={review.name}
                  text={review.text}
                  image={review.image}
                  compact
                />
              ))}
            </View>
          </ScrollView>
        </HomeSection>

        <HomeSection muted>
          <SectionHeader
            label="FAQ"
            title={HOME_CONTENT.faqTitle}
            subtitle={HOME_CONTENT.faqSubtitle}
          />
          <FaqAccordion items={FAQ} limit={5} />
          <Button
            label="Ask a question"
            variant="outline"
            className="mt-5"
            onPress={() => router.push(ROUTES.contactPage)}
          />
        </HomeSection>

        <HomeSection>
          <CTABanner
            title="Ready to plan your trip?"
            description="Call, WhatsApp, or send an enquiry — we reply within 24 hours."
            buttonLabel="Contact Us"
            onPress={() => router.push(ROUTES.contactPage)}
          />
        </HomeSection>
      </ScrollView>
    </SafeAreaView>
  );
}
