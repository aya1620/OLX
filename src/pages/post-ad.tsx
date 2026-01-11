import React, { useState, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import styles from '../styles/PostAd.module.css';
import Head from 'next/head';
import { Categories, Category, CategoryField } from '../components/Categories';
import { GetServerSideProps } from 'next';

interface PostAdProps {
    categories: Category[];
}

export default function PostAd({ categories }: PostAdProps) {
    const { language } = useLanguage();
    const [step, setStep] = useState<1 | 2>(1);
    const [selectedCat, setSelectedCat] = useState<Category | null>(null);

    // Dynamic fields state
    const [fields, setFields] = useState<CategoryField[]>([]);
    const [loadingFields, setLoadingFields] = useState(false);

    // Image upload state
    const [selectedImg, setSelectedImag] = useState<string[]>([]);
    const file = useRef<HTMLInputElement>(null);

    const t = {
        title: language === 'ar' ? 'أنشر إعلانك' : 'Post Your Ad',
        selectCatTitle: language === 'ar' ? 'اختر الفئة أولاً' : 'Select a Category First',
        details: language === 'ar' ? 'تفاصيل الإعلان' : 'Ad Details',
        adTitle: language === 'ar' ? 'عنوان الإعلان' : 'Ad Title',
        adTitlePlaceholder: language === 'ar' ? 'مثال: سامسونج اس 23 الترا بحالة ممتازة' : 'e.g. Samsung S23 Ultra in good condition',
        category: language === 'ar' ? 'الفئة' : 'Category',
        change: language === 'ar' ? 'تغيير' : 'Change',
        price: language === 'ar' ? 'السعر (د.أ)' : 'Price (USD)',
        description: language === 'ar' ? 'الوصف' : 'Description',
        descriptionPlaceholder: language === 'ar' ? 'صف منتجك بالتفصيل...' : 'Describe your item in detail...',
        photos: language === 'ar' ? 'الصور' : 'Photos',
        uploadText: language === 'ar' ? 'اضغط لإضافة صور' : 'Click to upload photos',
        postButton: language === 'ar' ? 'نشر الإعلان' : 'Post Ad',
    };

    const fetchFields = async (slug: string) => {
        setLoadingFields(true);
        setFields([]);

        try {
            await new Promise(resolve => setTimeout(resolve, 300));

            const url = `https://www.olx.com.lb/api/categoryFields?categorySlugs=${slug}&includeChildCategories=true&splitByCategoryIDs=true&flatChoices=true&groupChoicesBySection=true&flat=true`;
            const res = await fetch(url);
            if (!res.ok) throw new Error("Failed to fetch filters");

            const data = await res.json();
            const key = Object.keys(data)[0];
            const flatFields = data[key]?.flatFields || [];

            const formattedFields = flatFields.map((f: any) => ({
                id: f.id,
                name: f.name,
                type: f.valueType,
                choices: f.choices?.map((c: any) => ({
                    value: c.value,
                    label: c.label
                }))
            }));

            setFields(formattedFields);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingFields(false);
        }
    };

    const handleSelectCat = (cat: Category) => {
        setSelectedCat(cat);
        setStep(2);
        fetchFields(cat.slug);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            const newImages = filesArray.map(file => URL.createObjectURL(file));
            setSelectedImag(prev => [...prev, ...newImages]);
        }
    };

    const removeImage = (index: number) => {
        setSelectedImag(prev => prev.filter((_, i) => i !== index));
    };

    const triggerFileInput = () => {
        file.current?.click();
    };

    return (
        <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <Head>
                <title>OLX - {t.title}</title>
            </Head>
            <Navbar />

            <div className={styles.container}>
                <h1 className={styles.title}>{t.title}</h1>

                {step === 1 && (
                    <div>
                        <h2 className={styles.secTitle} style={{ textAlign: 'center' }}>{t.selectCatTitle}</h2>
                        <Categories categories={categories} onSelect={handleSelectCat} />
                    </div>
                )}

                {step === 2 && selectedCat && (
                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.section}>
                            <h2 className={styles.secTitle}>{t.details}</h2>

                            <div className={styles.inputGrp}>
                                <label className={styles.label}>{t.category}</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: 500 }}>
                                    <span>{language === 'ar' ? selectedCat.name_l1 : selectedCat.name}</span>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        style={{ background: 'none', border: 'none', color: '#FF7043', cursor: 'pointer', textDecoration: 'underline' }}
                                    >
                                        ({t.change})
                                    </button>
                                </div>
                            </div>


                            {loadingFields ? (
                                <p>Loading specific fields...</p>
                            ) : (
                                fields.map(field => (
                                    <div key={field.id} className={styles.inputGrp}>
                                        <label className={styles.label}>{field.name}</label>
                                        {(field.type === 'enum' || field.type === 'enum_multiple') ? (
                                            <select className={styles.select}>
                                                <option value="">Select {field.name}</option>
                                                {field.choices?.map((c, i) => (
                                                    <option key={i} value={c.value}>{c.label}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                className={styles.input}
                                                type={field.type === 'integer' || field.type === 'float' ? 'number' : 'text'}
                                                placeholder={field.name}
                                            />
                                        )}
                                    </div>
                                ))
                            )}

                            <div className={styles.inputGrp}>
                                <label className={styles.label}>{t.adTitle}</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    placeholder={t.adTitlePlaceholder}
                                />
                            </div>

                            <div className={styles.inputGrp}>
                                <label className={styles.label}>{t.price}</label>
                                <input
                                    className={styles.input}
                                    type="number"
                                    placeholder="0"
                                />
                            </div>

                            <div className={styles.inputGrp}>
                                <label className={styles.label}>{t.description}</label>
                                <textarea
                                    className={styles.textarea}
                                    placeholder={t.descriptionPlaceholder}
                                ></textarea>
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.secTitle}>{t.photos}</h2>

                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                ref={file}
                                style={{ display: 'none' }}
                                onChange={handleImageChange}
                            />

                            <div className={styles.imgGrid}>
                                {selectedImg.map((src, index) => (
                                    <div key={index} className={styles.imgContainer}>
                                        <img src={src} alt={`Preview ${index}`} className={styles.img} />
                                        <button
                                            type="button"
                                            className={styles.removeImgBtn}
                                            onClick={() => removeImage(index)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                                {selectedImg.length < 12 && (
                                    <div className={styles.imgUpload} onClick={triggerFileInput}>
                                        <div className={styles.uploadIcon}>📷</div>
                                        <p className={styles.uploadText}>{t.uploadText}</p>
                                    </div>
                                )}
                            </div>
                        </div>


                        <button className={styles.submitButton} type="submit">
                            {t.postButton}
                        </button>
                    </form>
                )}
            </div>

            <Footer />
        </div>
    );
}

export const getServerSideProps: GetServerSideProps = async () => {
    try {
        const res = await fetch("https://www.olx.com.lb/api/categories");
        const categories: Category[] = await res.json();

        return {
            props: {
                categories,
            },
        };
    } catch (error) {
        console.error("Error fetching categories:", error);
        return {
            props: {
                categories: [],
            },
        };
    }
};
