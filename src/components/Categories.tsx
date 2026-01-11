import React, { useEffect, useState } from "react";
import styles from "../styles/Categories.module.css";
import { useLanguage } from "../context/LanguageContext";

export interface Category {
  id: number;
  name: string;
  name_l1: string;
  slug: string;
  children?: Category[];
}

export interface Choice {
  value: string;
  label: string;
  seoSlug: {
    en: string;
    ar: string;
  };
}

export interface CategoryField {
  id: number;
  name: string;
  type: 'enum' | 'float' | 'integer' | 'string' | 'enum_multiple';
  filterType?: string;
  choices?: Choice[];
  minValue?: number;
  maxValue?: number;
}

interface Categories {
  categories: Category[];
  onSelect?: (category: Category) => void;
}

export const Categories = ({ categories, onSelect }: Categories) => {
  const { language } = useLanguage();
  const [error, setError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const [selectedSubCategory, setSelectedSubCat] = useState<Category | null>(null);
  const [fields, setFields] = useState<CategoryField[]>([]);
  const [loadingFields, setLoadingFields] = useState(false);


  const fetchFields = async (slug: string) => {
    setLoadingFields(true);
    setFields([]);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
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

  const handleSubCatClick = (sub: Category) => {
    if (onSelect) {
      onSelect(sub);
      return;
    }
    setSelectedSubCat(sub);
    fetchFields(sub.slug);
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setSelectedSubCat(null);
    setFields([]);
  };

  const renderCategories = (cats: Category[]) =>
    cats.map((cat, index) => (
      <div
        key={cat.id}
        className={`${styles.card} ${styles.animate}`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onClick={() => setSelectedCategory(cat)}
      >
        <span className={styles.categoryName}>
          {language === 'ar' ? cat.name_l1 : cat.name}
        </span>
      </div>
    ));

  const Modal = () => {
    if (!selectedCategory) return null;

    return (
      <div className={styles.modalOverlay} onClick={closeModal}>
        <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
          <button className={styles.closeButton} onClick={closeModal}>×</button>

          <div className={styles.modalHeader}>
            {selectedSubCategory && (
              <button
                className={styles.backBtn}
                onClick={() => {
                  setSelectedSubCat(null);
                  setFields([]);
                }}
              >
                ←
              </button>
            )}
            <h2 className={styles.modalTitle}>
              {selectedSubCategory
                ? (language === 'ar' ? selectedSubCategory.name_l1 : selectedSubCategory.name)
                : (language === 'ar' ? selectedCategory.name_l1 : selectedCategory.name)
              }
            </h2>
          </div>

          <div className={styles.modalBody}>
            {!selectedSubCategory ? (
              // List sub-categories
              <div className={styles.subGrid}>
                {selectedCategory.children?.map(sub => (
                  <div key={sub.id} className={styles.subCard} onClick={() => handleSubCatClick(sub)}>
                    {language === 'ar' ? sub.name_l1 : sub.name}
                  </div>
                ))}
              </div>
            ) : (

              <div className={styles.fieldsContainer}>
                {loadingFields ? (
                  <div className={styles.loadingSpinner}>
                    <div className={styles.spinner}></div>
                  </div>
                ) : (
                  fields.map(field => (
                    <div key={field.id} className={styles.fieldGroup}>
                      <label className={styles.fieldLabel}>{field.name}</label>

                      {(field.type === 'enum' || field.type === 'enum_multiple') && (
                        <select className={styles.selectInput}>
                          <option value="">Select {field.name}</option>
                          {field.choices?.map((choice, idx) => (
                            <option key={idx} value={choice.value}>{choice.label}</option>
                          ))}
                        </select>
                      )}

                      {(field.type === 'float' || field.type === 'integer') && (
                        <div className={styles.rangeInputs}>
                          <input type="number" placeholder="Min" className={styles.numberInput} />
                          <span className={styles.separator}>-</span>
                          <input type="number" placeholder="Max" className={styles.numberInput} />
                        </div>
                      )}
                    </div>
                  ))
                )}
                {!loadingFields && fields.length === 0 && (
                  <p className={styles.noFields}>No specific filters available for this category.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };



  if (error) {
    return <p>Failed to load categories</p>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {language === 'ar' ? 'جميع الفئات' : 'All Categories'}
      </h2>
      <div className={styles.grid}>
        {renderCategories(categories)}
      </div>
      <Modal />
    </div>
  );
};
